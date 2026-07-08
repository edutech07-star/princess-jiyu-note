'use client';

import { useState } from 'react';
import { AnalysisResult, Problem, FillInBlankProblem } from '@/types';

interface ResultDisplayProps {
  result: AnalysisResult;
}

const cardStyle = {
  background: 'rgba(255,255,255,0.88)',
  border: '2px solid rgba(127,209,75,0.3)',
  boxShadow: '0 4px 24px rgba(127,209,75,0.1)',
  backdropFilter: 'blur(12px)',
};

/** AI가 생성한 SVG 그림에서 스크립트·이벤트 속성을 제거해 안전하게 만듭니다 */
function sanitizeSvg(svg: string): string {
  return svg
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<image[\s\S]*?>/gi, '')
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
    .replace(/href\s*=\s*("|')\s*javascript:[^"']*\1/gi, '');
}

/** 문제에 딸린 그래프·도형 SVG 그림 */
function FigureView({ svg }: { svg: string }) {
  if (!svg || !svg.includes('<svg')) return null;
  return (
    <div className="mt-3 mb-1 mx-auto max-w-[260px] rounded-xl p-2"
      style={{ background: '#fff', border: '1.5px solid rgba(127,209,75,0.3)' }}
      dangerouslySetInnerHTML={{ __html: sanitizeSvg(svg) }} />
  );
}

/** 분석 결과 전체 표시 컴포넌트 */
export default function ResultDisplay({ result }: ResultDisplayProps) {
  const [problemAnswers, setProblemAnswers] = useState<Record<number, boolean>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<number, boolean>>({});
  const [fillInputs, setFillInputs] = useState<Record<number, string>>({});

  const toggleProblemAnswer = (id: number): void =>
    setProblemAnswers((p) => ({ ...p, [id]: !p[id] }));
  const toggleFillAnswer = (id: number): void =>
    setFillAnswers((p) => ({ ...p, [id]: !p[id] }));
  const updateFillInput = (id: number, val: string): void =>
    setFillInputs((p) => ({ ...p, [id]: val }));

  return (
    <div className="mt-8 space-y-5 fade-in-up">

      {/* 분석 결과 요약 */}
      <div className="rounded-2xl p-5" style={cardStyle}>
        <h2 className="text-base font-black mb-4 flex items-center gap-2" style={{ color: '#3d8b1a' }}>
          <span className="twinkle text-lg" style={{ color: '#7FD14B' }}>✦</span>
          문제 분석 결과
          <span className="twinkle-delay text-lg" style={{ color: '#7FD14B' }}>✦</span>
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: '과목', value: result.subject },
            { label: '학년', value: `중학교 ${result.grade}학년` },
            { label: '단원', value: result.unit },
            { label: '주제', value: result.topic },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-xl p-3"
              style={{ background: 'rgba(127,209,75,0.1)', border: '1px solid rgba(127,209,75,0.25)' }}>
              <p className="text-xs font-bold mb-0.5" style={{ color: '#7FD14B' }}>{label}</p>
              <p className="font-bold text-sm" style={{ color: '#1a3a0a' }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 핵심 개념 분석 */}
      <div className="rounded-2xl p-5" style={cardStyle}>
        <h2 className="text-base font-black mb-4 flex items-center gap-2" style={{ color: '#3d8b1a' }}>
          <span className="twinkle-delay text-lg" style={{ color: '#7FD14B' }}>🪽</span>
          핵심 개념 분석
          <span className="twinkle text-lg" style={{ color: '#7FD14B' }}>🪽</span>
        </h2>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-black mb-1" style={{ color: '#7FD14B' }}>★ 핵심 개념</p>
            <p className="font-bold text-sm" style={{ color: '#1a3a0a' }}>{result.conceptAnalysis.mainConcept}</p>
          </div>
          <div>
            <p className="text-xs font-black mb-1" style={{ color: '#7FD14B' }}>★ 개념 설명</p>
            <p className="text-sm leading-relaxed" style={{ color: '#2d5a1a' }}>{result.conceptAnalysis.explanation}</p>
          </div>
          <div>
            <p className="text-xs font-black mb-2" style={{ color: '#7FD14B' }}>✦ 관련 개념</p>
            <div className="flex flex-wrap gap-2">
              {result.conceptAnalysis.subConcepts.map((c, i) => (
                <span key={i} className="px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: 'rgba(127,209,75,0.15)', border: '1px solid rgba(127,209,75,0.4)', color: '#3d8b1a' }}>
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-black mb-2" style={{ color: '#7FD14B' }}>✦ 핵심 용어</p>
            <div className="flex flex-wrap gap-2">
              {result.conceptAnalysis.keyTerms.map((t, i) => (
                <span key={i} className="px-3 py-1 rounded-full text-xs font-black"
                  style={{ background: 'linear-gradient(135deg, #7FD14B, #a3e635)', color: '#fff', boxShadow: '0 2px 8px rgba(127,209,75,0.3)' }}>
                  ✦ {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 유사 문제 */}
      <div className="rounded-2xl p-5" style={cardStyle}>
        <h2 className="text-base font-black mb-4 flex items-center gap-2" style={{ color: '#3d8b1a' }}>
          <span className="twinkle-delay2 text-lg" style={{ color: '#7FD14B' }}>★</span>
          유사 문제
          <span className="ml-auto text-xs font-normal text-gray-400">{result.generatedProblems.length}개</span>
        </h2>
        <div className="space-y-4">
          {result.generatedProblems.map((problem) => (
            <ProblemCard key={problem.id} problem={problem}
              showAnswer={!!problemAnswers[problem.id]}
              onToggleAnswer={() => toggleProblemAnswer(problem.id)} />
          ))}
        </div>
      </div>

      {/* 빈칸 채우기 */}
      <div className="rounded-2xl p-5" style={cardStyle}>
        <h2 className="text-base font-black mb-4 flex items-center gap-2" style={{ color: '#3d8b1a' }}>
          <span className="twinkle text-lg" style={{ color: '#7FD14B' }}>🪽</span>
          빈칸 채우기 문제
          <span className="ml-auto text-xs font-normal text-gray-400">10개</span>
        </h2>
        <div className="space-y-3">
          {result.fillInBlankProblems.map((problem) => (
            <FillInBlankCard key={problem.id} problem={problem}
              showAnswer={!!fillAnswers[problem.id]}
              inputValue={fillInputs[problem.id] ?? ''}
              onToggleAnswer={() => toggleFillAnswer(problem.id)}
              onInputChange={(val) => updateFillInput(problem.id, val)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProblemCard({ problem, showAnswer, onToggleAnswer }: {
  problem: Problem; showAnswer: boolean; onToggleAnswer: () => void;
}) {
  return (
    <div className="rounded-xl p-4" style={{ background: '#f7fff3', border: '1.5px solid rgba(127,209,75,0.25)' }}>
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
          style={{ background: 'linear-gradient(135deg, #7FD14B, #a3e635)', boxShadow: '0 2px 8px rgba(127,209,75,0.4)' }}>
          {problem.id}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-relaxed" style={{ color: '#1a3a0a' }}>{problem.question}</p>
          {problem.figure && <FigureView svg={problem.figure} />}
          {problem.options && problem.options.length > 0 && (
            <ul className="mt-2 space-y-1">
              {problem.options.map((opt, i) => (
                <li key={i} className="text-xs pl-1" style={{ color: '#2d5a1a' }}>{opt}</li>
              ))}
            </ul>
          )}
          <button onClick={onToggleAnswer} className="mt-3 text-xs font-black transition-colors"
            style={{ color: '#7FD14B' }}>
            {showAnswer ? '▲ 정답 숨기기' : '▼ 정답 보기'}
          </button>
          {showAnswer && (
            <div className="mt-2 p-3 rounded-xl"
              style={{ background: 'rgba(127,209,75,0.12)', border: '1px solid rgba(127,209,75,0.3)' }}>
              <p className="font-black text-sm" style={{ color: '#3d8b1a' }}>✦ 정답: {problem.answer}</p>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: '#2d5a1a' }}>{problem.explanation}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FillInBlankCard({ problem, showAnswer, inputValue, onToggleAnswer, onInputChange }: {
  problem: FillInBlankProblem; showAnswer: boolean;
  inputValue: string; onToggleAnswer: () => void; onInputChange: (v: string) => void;
}) {
  const isCorrect = inputValue.trim() === problem.answer.trim();
  return (
    <div className="rounded-xl p-4" style={{ background: '#f7fff3', border: '1.5px solid rgba(127,209,75,0.25)' }}>
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
          style={{ background: 'linear-gradient(135deg, #4ade80, #7FD14B)', boxShadow: '0 2px 8px rgba(127,209,75,0.4)' }}>
          {problem.id}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm leading-relaxed mb-2" style={{ color: '#1a3a0a' }}>{problem.sentence}</p>
          {problem.hint && <p className="text-xs mb-2" style={{ color: '#7FD14B' }}>💡 힌트: {problem.hint}</p>}
          <div className="flex items-center gap-2">
            <input type="text" value={inputValue} onChange={(e) => onInputChange(e.target.value)}
              placeholder="정답을 입력하세요"
              className="flex-1 px-3 py-1.5 rounded-lg text-sm outline-none transition-all"
              style={inputValue
                ? isCorrect
                  ? { background: '#f0fff4', border: '2px solid #7FD14B', color: '#3d8b1a' }
                  : { background: '#fff1f2', border: '2px solid #fca5a5', color: '#e11d48' }
                : { background: '#fff', border: '2px solid rgba(127,209,75,0.3)', color: '#1a3a0a' }
              } />
            {inputValue && <span className="text-xl">{isCorrect ? '⭕' : '❌'}</span>}
          </div>
          <button onClick={onToggleAnswer} className="mt-2 text-xs font-black" style={{ color: '#7FD14B' }}>
            {showAnswer ? '▲ 정답 숨기기' : '▼ 정답 보기'}
          </button>
          {showAnswer && (
            <div className="mt-2 p-2 rounded-lg"
              style={{ background: 'rgba(127,209,75,0.12)', border: '1px solid rgba(127,209,75,0.3)' }}>
              <p className="font-black text-sm" style={{ color: '#3d8b1a' }}>✦ 정답: {problem.answer}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
