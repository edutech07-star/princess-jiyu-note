/**
 * OpenAI Vision API에 전달할 분석 프롬프트를 생성합니다.
 * @param subject - 선택된 과목
 * @param count - 생성할 유사 문제 개수
 */
export const buildAnalysisPrompt = (subject: string, count: number): string => {
  return `당신은 중학교 ${subject} 전문 교사입니다. 업로드된 문제 사진을 분석하고 아래 JSON 형식으로만 응답해주세요.

규칙:
1. 업로드된 문제의 주제와 관련 개념을 정확히 분석합니다.
2. 업로드된 문제와 유사한 유형의 문제를 정확히 ${count}개 생성합니다.
3. 해당 단원의 핵심 개념에 대한 빈칸 채우기 문제를 정확히 10개 생성합니다.
4. 모든 내용은 중학교 수준에 맞게 작성합니다.
5. 반드시 아래 JSON 형식으로만 응답하세요.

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
      "type": "multiple_choice"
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
