/**
 * OpenAI Vision API에 전달할 분석 프롬프트를 생성합니다.
 * @param subject - 선택된 과목
 * @param count - 생성할 유사 문제 개수
 */
export const buildAnalysisPrompt = (subject: string, count: number): string => {
  return `당신은 중학교 ${subject} 전문 교사입니다. 업로드된 문제 사진을 분석하고 아래 JSON 형식으로만 응답해주세요.

규칙:
1. 업로드된 문제의 주제와 관련 개념을 정확히 분석합니다.
2. 업로드된 문제와 유사한 "유형·난이도"의 문제를 정확히 ${count}개 생성합니다. 단, 원본 문제의 숫자·값을 그대로 베끼지 말고 반드시 새로운 숫자(변·길이·계수·좌표·각도 등)로 바꿉니다. 생성하는 ${count}개의 문제도 서로 숫자가 겹치지 않게 각각 다르게 만듭니다. figure(그림) 안의 수치 라벨도 반드시 그 문제의 새 숫자와 일치시킵니다. (예: 원본이 "밑변 4x-8, 높이 5"였다면 → "밑변 6x+2, 높이 9"처럼 값을 바꿔서 출제)
3. 해당 단원의 핵심 개념에 대한 빈칸 채우기 문제를 정확히 10개 생성합니다.
4. 모든 내용은 중학교 수준에 맞게 작성합니다.
5. 반드시 아래 JSON 형식으로만 응답하세요.
[계산 정확성 — 가장 중요]
- 모든 문제는 답을 먼저 정하지 말고, "explanation"에 한 단계씩 직접 계산 과정을 적은 뒤 그 결과로 정답을 정합니다.
- 계산을 마친 후 반드시 검산(다시 한 번 대입·확인)하고, 풀이의 최종 결과와 "answer"가 정확히 일치하는지 확인합니다. 절대 어림짐작으로 답을 고르지 마세요.
- 객관식(multiple_choice)은 계산으로 나온 최종 값과 똑같은 값을 가진 선택지를 "options"에서 찾아, 그 선택지의 번호와 내용을 "answer"에 그대로 적습니다. (예: 계산 결과가 24인데 ②번이 24라면 answer는 "② 24") 번호와 내용이 서로 어긋나면 안 됩니다.
- "options"에는 정답이 반드시 하나 포함되어야 하고, 오답들도 흔히 하는 계산 실수에서 나올 법한 그럴듯한 값으로 만듭니다.
- 분수·소수·단위(cm, cm² 등)를 끝까지 정확히 처리합니다.
6. 다음 중 하나라도 해당하면 반드시 각 문제의 "figure" 필드에 SVG 마크업을 넣어 그림을 함께 만듭니다(매우 중요, 절대 빠뜨리지 말 것):
   - 도형: 삼각형, 사각형, 직사각형, 정사각형, 사다리꼴, 평행사변형, 마름모, 원, 부채꼴, 다각형, 정다면체 등 도형의 넓이·둘레·각도·길이·부피를 다루는 문제
   - 그래프/좌표평면: 일차함수, 이차함수, 정비례·반비례 등 그래프가 등장하는 문제
   - 수직선, 표, 그림으로 주어진 자료
   원본 문제에 그림이 있었다면, 그와 같은 유형의 유사 문제에도 똑같이 그림(figure)을 넣어야 합니다. 순수 계산/암기 문제처럼 그림이 전혀 필요 없을 때만 "figure"를 생략합니다.

[figure(SVG) 작성 규칙]
- 순수 SVG 마크업만 작성합니다. <script>나 외부 이미지(<image>), 이벤트 속성(onclick 등)은 절대 사용하지 않습니다.
- 반드시 <svg ... viewBox="0 0 240 240" width="100%" ...> 형태로, 크기는 너비 100%로 잘 맞게 합니다.
- 좌표평면 문제는 x축·y축을 그리고(화살표), 원점 O와 눈금 숫자(예: -2, 2, 4), 그래프 직선/곡선, 그리고 각 그래프의 식 라벨(예: y=ax)을 stroke 색으로 구분해 그립니다. SVG는 y가 아래로 증가하므로 위쪽이 양수가 되도록 좌표를 변환해 그립니다.
- 글자는 font-size 11~13, 선은 적당한 두께로 또렷하게 합니다. 색은 검정 축에 컬러 그래프(예: #e11d48, #f59e0b)로 구분합니다.
- 문제의 정답을 그대로 노출하지 말고, 문제를 풀 수 있을 만큼의 그림 정보만 담습니다.
- 단, 문제 문장에서 주어진 수치·식(밑변·높이·변의 길이·각도·좌표 등)은 그림에 반드시 라벨로 표시합니다. 그래야 그림만 보고 문제를 풀 수 있습니다. 구하려는 미지의 값만 라벨에서 생략합니다.
- 도형(삼각형·사각형·원 등)은 <polygon>/<rect>/<circle>로 그리고 연한 색으로 fill 하며, 높이 보조선은 점선(stroke-dasharray)으로 그립니다.

예시1(좌표평면):
"figure": "<svg viewBox='0 0 240 240' width='100%' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='120' x2='220' y2='120' stroke='#333' stroke-width='1.5'/><line x1='120' y1='20' x2='120' y2='220' stroke='#333' stroke-width='1.5'/><text x='124' y='135' font-size='12'>O</text><line x1='40' y1='200' x2='200' y2='40' stroke='#e11d48' stroke-width='2'/><text x='200' y='40' font-size='12' fill='#e11d48'>y=ax</text></svg>"

예시2(삼각형 - 밑변 4x-8, 높이 5가 주어진 경우):
"figure": "<svg viewBox='0 0 240 200' width='100%' xmlns='http://www.w3.org/2000/svg'><polygon points='120,30 220,180 20,180' stroke='#333' stroke-width='2' fill='#bbf7d0'/><line x1='120' y1='30' x2='120' y2='180' stroke='#333' stroke-width='1.5' stroke-dasharray='4'/><text x='128' y='110' font-size='13' fill='#333'>5</text><text x='95' y='196' font-size='13' fill='#333'>4x-8</text></svg>"

예시3(사다리꼴 - 윗변 a, 아랫변 b, 높이 h가 주어진 경우):
"figure": "<svg viewBox='0 0 240 180' width='100%' xmlns='http://www.w3.org/2000/svg'><polygon points='70,30 170,30 210,150 30,150' stroke='#333' stroke-width='2' fill='#bbf7d0'/><line x1='120' y1='30' x2='120' y2='150' stroke='#333' stroke-width='1.5' stroke-dasharray='4'/><text x='112' y='22' font-size='13' fill='#333'>a</text><text x='112' y='168' font-size='13' fill='#333'>b</text><text x='128' y='95' font-size='13' fill='#333'>h</text></svg>"

{
  "subject": "${subject}",
  "topic": "문제의 주제 (예: 이차방정식, 광합성, 임진왜란)",
  "grade": "1 또는 2 또는 3",
  "unit": "해당 단원명",
  "conceptAnalysis": {
    "mainConcept": "핵심 개념 한 줄 설명",
    "subConcepts": ["관련 개념1", "관련 개념2", "관련 개념3"],
    "explanation": "핵심 개념에 대한 150~200자 설명",
    "keyTerms": ["핵심 용어1", "핵심 용어2", "핵심 용어3", "핵심 용어4"]
  },
  "generatedProblems": [
    {
      "id": 1,
      "question": "문제 내용",
      "options": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "③ 선택지3",
      "explanation": "이 문제의 정답이 ③인 이유...",
      "type": "multiple_choice",
      "figure": "<svg ...>...</svg> (그림이 필요한 문제만, 아니면 이 필드 생략)"
    }
  ],
  "fillInBlankProblems": [
    {
      "id": 1,
      "sentence": "___은(는) ~하는 과정이다.",
      "answer": "정답 단어",
      "hint": "초성 힌트 또는 관련 힌트"
    }
  ]
}

정확히 ${count}개의 유사 문제(generatedProblems)와 10개의 빈칸 채우기 문제(fillInBlankProblems)를 만들어주세요.`;
};
