/** 선택 가능한 과목 타입 */
export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

/** 생성된 문제 타입 */
export interface Problem {
  id: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  type: 'multiple_choice' | 'short_answer';
}

/** 빈칸 채우기 문제 타입 */
export interface FillInBlankProblem {
  id: number;
  sentence: string;
  answer: string;
  hint?: string;
}

/** 개념 분석 결과 타입 */
export interface ConceptAnalysis {
  mainConcept: string;
  subConcepts: string[];
  explanation: string;
  keyTerms: string[];
}

/** 전체 분석 결과 타입 */
export interface AnalysisResult {
  subject: string;
  topic: string;
  grade: string;
  unit: string;
  conceptAnalysis: ConceptAnalysis;
  generatedProblems: Problem[];
  fillInBlankProblems: FillInBlankProblem[];
}
