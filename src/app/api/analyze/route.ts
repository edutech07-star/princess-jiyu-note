import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { logger } from '@/utils/logger';
import { buildAnalysisPrompt } from '@/utils/prompts';

/** 계산이 중요한 과목 — 생성된 문제의 정답을 별도 모델로 재검산한다 */
const CALC_SUBJECTS = ['수학', '과학'];

interface GenProblem {
  id: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  type: string;
}

/**
 * 생성된 문제들을 추론 모델로 다시 풀어 정답·풀이를 교정한다.
 * GPT-4o가 문제 생성 중 저지르는 산술 실수를 잡기 위한 검산 단계.
 * 실패하면 원본 답을 그대로 유지한다(요청 전체를 깨뜨리지 않음).
 */
async function verifyAnswers(openai: OpenAI, problems: GenProblem[]): Promise<GenProblem[]> {
  const items = problems.map((p) => ({ id: p.id, question: p.question, options: p.options ?? null, type: p.type }));
  const prompt = `당신은 꼼꼼한 중학교 수학·과학 교사입니다. 아래 문제들을 하나씩 정확히 풀어주세요.
각 문제마다 반드시 한 단계씩 직접 계산하고, 계산이 끝나면 검산(다시 대입해 확인)한 뒤 최종 정답을 정합니다.
- 객관식(multiple_choice)은 계산 결과와 일치하는 선택지를 options에서 찾아 번호와 내용을 그대로 "answer"에 적습니다. (예: "② 72 cm²")
- 주관식(short_answer)은 정답 값을 "answer"에 적습니다.
- "explanation"에는 단계별 계산 과정을 간단히 적습니다.
아래 JSON 형식으로만 응답하세요:
{"problems":[{"id":1,"answer":"정답","explanation":"풀이"}]}

문제들:
${JSON.stringify(items, null, 2)}`;

  const tryModel = async (model: string) => {
    const params: Record<string, unknown> = {
      model,
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    };
    if (!model.startsWith('o')) params.temperature = 0; // 추론 모델은 temperature 미지원
    const r = await openai.chat.completions.create(params as never);
    return r.choices[0]?.message?.content ?? '';
  };

  let content = '';
  try {
    content = await tryModel('o4-mini');
  } catch (e) {
    logger.warn('검산 모델(o4-mini) 실패, gpt-4o로 대체', e);
    try { content = await tryModel('gpt-4o'); } catch (e2) { logger.warn('검산 대체도 실패', e2); return problems; }
  }

  try {
    const verified: { problems?: { id: number; answer?: string; explanation?: string }[] } = JSON.parse(content);
    const byId = new Map(verified.problems?.map((v) => [v.id, v]));
    let corrected = 0;
    const merged = problems.map((p) => {
      const v = byId.get(p.id);
      if (v?.answer && v.answer !== p.answer) corrected++;
      return v?.answer ? { ...p, answer: v.answer, explanation: v.explanation ?? p.explanation } : p;
    });
    logger.info('정답 검산 완료', { total: problems.length, corrected });
    return merged;
  } catch (e) {
    logger.warn('검산 응답 파싱 실패, 원본 유지', e);
    return problems;
  }
}

/**
 * 문제 사진을 분석하고 유사 문제를 생성하는 API 엔드포인트
 * POST /api/analyze
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File | null;
    const subject = formData.get('subject') as string | null;
    const countStr = formData.get('count') as string | null;

    if (!image || !subject) {
      logger.warn('필수 파라미터 누락', { hasImage: !!image, subject });
      return NextResponse.json({ error: '이미지와 과목을 선택해주세요.' }, { status: 400 });
    }

    const count = parseInt(countStr ?? '5', 10);

    // 이미지를 base64로 변환
    const bytes = await image.arrayBuffer();
    const base64Image = Buffer.from(bytes).toString('base64');
    const mimeType = image.type || 'image/jpeg';

    logger.info('문제 분석 시작', { subject, count, imageSize: `${Math.round(image.size / 1024)}KB` });

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const prompt = buildAnalysisPrompt(subject, count);

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
                detail: 'high',
              },
            },
            {
              type: 'text',
              text: prompt,
            },
          ],
        },
      ],
      max_tokens: 4096,
      temperature: 0.2, // 계산 정확성을 위해 낮게 유지
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('AI 응답이 비어있습니다.');
    }

    const result = JSON.parse(content);
    logger.info('문제 생성 완료', {
      subject,
      generatedCount: result.generatedProblems?.length,
      fillInBlankCount: result.fillInBlankProblems?.length,
    });

    // 수학·과학은 정답을 추론 모델로 재검산해 산술 실수를 교정한다
    if (CALC_SUBJECTS.includes(subject) && Array.isArray(result.generatedProblems) && result.generatedProblems.length > 0) {
      result.generatedProblems = await verifyAnswers(openai, result.generatedProblems);
    }

    return NextResponse.json(result);
  } catch (err) {
    logger.error('문제 생성 API 오류', err);

    if (err instanceof SyntaxError) {
      return NextResponse.json({ error: 'AI 응답 파싱에 실패했습니다. 다시 시도해주세요.' }, { status: 500 });
    }

    return NextResponse.json({ error: '문제 생성에 실패했습니다. 다시 시도해주세요.' }, { status: 500 });
  }
}
