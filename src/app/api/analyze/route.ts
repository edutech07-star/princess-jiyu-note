import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { logger } from '@/utils/logger';
import { buildAnalysisPrompt } from '@/utils/prompts';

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

    return NextResponse.json(result);
  } catch (err) {
    logger.error('문제 생성 API 오류', err);

    if (err instanceof SyntaxError) {
      return NextResponse.json({ error: 'AI 응답 파싱에 실패했습니다. 다시 시도해주세요.' }, { status: 500 });
    }

    return NextResponse.json({ error: '문제 생성에 실패했습니다. 다시 시도해주세요.' }, { status: 500 });
  }
}
