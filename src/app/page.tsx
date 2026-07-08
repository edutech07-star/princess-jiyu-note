'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import ResultDisplay from '@/components/ResultDisplay';
import { Subject, AnalysisResult } from '@/types';
import { logger } from '@/utils/logger';

/** 배경 별 + 날개 장식 */
function WishcoreDecor() {
  const stars = [
    { char: '⭐', x: 3,  y: 6,  size: 22, cls: 'twinkle' },
    { char: '✦',  x: 90, y: 4,  size: 16, cls: 'twinkle-delay' },
    { char: '★',  x: 8,  y: 18, size: 18, cls: 'twinkle-delay2' },
    { char: '✧',  x: 93, y: 15, size: 13, cls: 'twinkle' },
    { char: '⭐', x: 1,  y: 35, size: 20, cls: 'twinkle-delay' },
    { char: '★',  x: 95, y: 33, size: 15, cls: 'twinkle-delay2' },
    { char: '✦',  x: 5,  y: 50, size: 17, cls: 'twinkle' },
    { char: '⭐', x: 91, y: 50, size: 22, cls: 'twinkle-delay' },
    { char: '✧',  x: 2,  y: 65, size: 14, cls: 'twinkle-delay2' },
    { char: '★',  x: 94, y: 67, size: 18, cls: 'twinkle' },
    { char: '✦',  x: 7,  y: 80, size: 16, cls: 'twinkle-delay' },
    { char: '⭐', x: 89, y: 82, size: 20, cls: 'twinkle-delay2' },
    { char: '★',  x: 4,  y: 92, size: 15, cls: 'twinkle' },
    { char: '✧',  x: 92, y: 93, size: 13, cls: 'twinkle-delay' },
    { char: '⭐', x: 48, y: 2,  size: 18, cls: 'twinkle-delay2' },
    { char: '✦',  x: 50, y: 97, size: 16, cls: 'twinkle' },
    { char: '★',  x: 22, y: 10, size: 12, cls: 'twinkle-delay' },
    { char: '✧',  x: 75, y: 10, size: 12, cls: 'twinkle-delay2' },
    { char: '⭐', x: 20, y: 88, size: 14, cls: 'twinkle' },
    { char: '★',  x: 76, y: 90, size: 13, cls: 'twinkle-delay' },
  ];
  const wings = [
    { x: 2,  y: 28, size: 48, flip: false, cls: 'float',       op: 0.35 },
    { x: 91, y: 28, size: 48, flip: true,  cls: 'float-delay', op: 0.35 },
    { x: 0,  y: 55, size: 36, flip: false, cls: 'float-delay', op: 0.25 },
    { x: 93, y: 55, size: 36, flip: true,  cls: 'float',       op: 0.25 },
    { x: 3,  y: 78, size: 30, flip: false, cls: 'float',       op: 0.2  },
    { x: 92, y: 78, size: 30, flip: true,  cls: 'float-delay', op: 0.2  },
    { x: 42, y: 96, size: 28, flip: false, cls: 'float-delay', op: 0.18 },
    { x: 52, y: 96, size: 28, flip: true,  cls: 'float',       op: 0.18 },
  ];
  // 누끼 딴 별 캐릭터 마스코트 — 곳곳에 작은 크기로 배치
  const mascots = [
    { x: 5,  y: 24, size: 80, flip: false, cls: 'float',       op: 0.9,  rot: -8 },
    { x: 86, y: 20, size: 72, flip: true,  cls: 'float-delay', op: 0.85, rot: 10 },
    { x: 3,  y: 46, size: 62, flip: false, cls: 'float-delay', op: 0.8,  rot: 6  },
    { x: 88, y: 44, size: 78, flip: true,  cls: 'float',       op: 0.85, rot: -6 },
    { x: 8,  y: 70, size: 68, flip: false, cls: 'float',       op: 0.8,  rot: 12 },
    { x: 85, y: 68, size: 58, flip: true,  cls: 'float-delay', op: 0.75, rot: -10 },
    { x: 13, y: 88, size: 74, flip: false, cls: 'float-delay', op: 0.85, rot: -5 },
    { x: 81, y: 90, size: 64, flip: true,  cls: 'float',       op: 0.8,  rot: 8  },
    { x: 45, y: 92, size: 56, flip: false, cls: 'float',       op: 0.7,  rot: 0  },
  ];
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 연두 광원 */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[380px] rounded-full opacity-25"
        style={{ background: 'radial-gradient(ellipse, #bbf7d0, #86efac, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #a3e635, transparent 70%)' }} />
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-18"
        style={{ background: 'radial-gradient(circle, #7FD14B, transparent 70%)' }} />

      {/* 별 */}
      {stars.map((s, i) => (
        <span key={i} className={`absolute select-none ${s.cls}`}
          style={{ left: `${s.x}%`, top: `${s.y}%`, fontSize: `${s.size}px`, color: i % 2 === 0 ? '#7FD14B' : '#a3e635', opacity: 0.6 }}>
          {s.char}
        </span>
      ))}

      {/* 날개 */}
      {wings.map((w, i) => (
        <span key={i} className={`absolute select-none ${w.cls}`}
          style={{ left: `${w.x}%`, top: `${w.y}%`, fontSize: `${w.size}px`, opacity: w.op, transform: w.flip ? 'scaleX(-1)' : 'none' }}>
          🪽
        </span>
      ))}

      {/* 별 캐릭터 마스코트 (누끼) */}
      {mascots.map((m, i) => (
        <img key={i} src="/star-mascot.png" alt="" aria-hidden
          className={`absolute select-none ${m.cls}`}
          style={{
            left: `${m.x}%`, top: `${m.y}%`, width: `${m.size}px`, height: 'auto',
            opacity: m.op,
            transform: `${m.flip ? 'scaleX(-1) ' : ''}rotate(${m.rot}deg)`,
            filter: 'drop-shadow(0 2px 6px rgba(127,209,75,0.35))',
          }} />
      ))}
    </div>
  );
}

export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [problemCount, setProblemCount] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  /** 문제 생성 요청을 처리합니다 */
  const handleGenerate = async (): Promise<void> => {
    if (!selectedSubject) { setError('과목을 먼저 선택해주세요! 📚'); return; }
    if (!uploadedImage) { setError('문제 사진을 업로드해주세요! 📷'); return; }
    setIsLoading(true); setError(null); setResult(null);
    try {
      const formData = new FormData();
      formData.append('image', uploadedImage);
      formData.append('subject', selectedSubject);
      formData.append('count', problemCount.toString());
      logger.info('문제 생성 요청', { subject: selectedSubject, count: problemCount });
      const response = await fetch('/api/analyze', { method: 'POST', body: formData });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? '문제 생성에 실패했습니다.');
      setResult(data);
      setTimeout(() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch (err) {
      logger.error('문제 생성 실패', err);
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const canGenerate = !!selectedSubject && !!uploadedImage && !isLoading;

  return (
    <main className="min-h-screen relative overflow-x-hidden"
      style={{ background: 'linear-gradient(160deg, #f0fff4 0%, #dcfce7 35%, #f7ffe0 70%, #ecfdf5 100%)' }}>

      <WishcoreDecor />

      {/* ── NCT WISH 사진 (전체 표시) ── */}
      <div className="relative w-full z-10">
        <img src="/nct-wish.jpg" alt="NCT WISH" className="w-full h-auto block no-drag" />
        {/* 아래 블렌드 */}
        <div className="absolute bottom-0 left-0 right-0 h-28"
          style={{ background: 'linear-gradient(to bottom, transparent, #f0fff4)' }} />
        {/* 살짝 연두 틴트 오버레이 */}
        <div className="absolute inset-0" style={{ background: 'rgba(187,247,208,0.08)' }} />
        {/* 타이틀 */}
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 md:pb-12">
          <div className="text-center px-7 py-5 rounded-3xl"
            style={{
              background: 'rgba(255,255,255,0.55)',
              backdropFilter: 'blur(14px)',
              border: '2px solid rgba(127,209,75,0.45)',
              boxShadow: '0 4px 30px rgba(127,209,75,0.2)',
            }}>
            <div className="flex items-center justify-center gap-3 mb-1">
              <span className="float text-2xl">🪽</span>
              <h1 className="text-2xl md:text-3xl font-black green-title">공주 지유의 오답노트</h1>
              <span className="float-delay text-2xl">🪽</span>
            </div>
            <p className="text-xs font-semibold mt-1" style={{ color: '#3d8b1a' }}>
              ✦ 문제 사진을 올리면 AI가 비슷한 문제를 만들어드려요! ✦
            </p>
          </div>
        </div>
      </div>

      {/* ── NCT WISH 지유 라벨 ── */}
      <div className="flex items-center justify-center gap-2 py-3 z-10 relative">
        <span className="twinkle text-xl" style={{ color: '#7FD14B' }}>★</span>
        <span className="text-base font-black tracking-widest"
          style={{ color: '#5cb81a', textShadow: '0 0 10px rgba(127,209,75,0.5)' }}>NCT WISH</span>
        <span className="text-sm font-bold" style={{ color: '#f97316' }}>지유</span>
        <span className="twinkle-delay text-xl">🩷</span>
      </div>

      {/* ── 콘텐츠 ── */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 pb-10">

        {/* 과목 태그 */}
        <div className="flex justify-center gap-2 mb-5">
          {['국어', '영어', '수학', '과학', '역사'].map((s) => (
            <span key={s} className="text-xs px-3 py-1 rounded-full font-bold"
              style={{ background: 'rgba(127,209,75,0.15)', border: '1px solid rgba(127,209,75,0.4)', color: '#3d8b1a' }}>
              {s}
            </span>
          ))}
        </div>

        {/* 메인 카드 */}
        <div className="wish-card rounded-3xl p-6">
          <SubjectSelector selected={selectedSubject} onSelect={setSelectedSubject} />
          <ImageUploader onImageUpload={setUploadedImage} uploadedImage={uploadedImage} />
          <ProblemCountSelector count={problemCount} onChange={setProblemCount} />

          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl text-sm text-center font-medium"
              style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#e11d48' }}>
              ⚠️ {error}
            </div>
          )}

          <div className="text-center">
            <button onClick={handleGenerate} disabled={!canGenerate}
              className={`px-10 py-4 rounded-2xl text-lg transition-all duration-300
                ${canGenerate ? 'wish-btn cursor-pointer' : 'cursor-not-allowed'}
              `}
              style={!canGenerate ? {
                background: '#e5e7eb', border: '2px solid #d1d5db', color: '#9ca3af',
              } : {}}>
              {isLoading ? (
                <span className="flex items-center gap-3">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  AI가 문제를 만드는 중...
                </span>
              ) : (
                <span>🪽 문제 생성하기 ★</span>
              )}
            </button>
            {!canGenerate && !isLoading && (
              <p className="text-xs mt-2" style={{ color: '#9ca3af' }}>과목과 사진을 선택하면 활성화됩니다</p>
            )}
          </div>
        </div>

        {/* 로딩 */}
        {isLoading && (
          <div className="mt-6 wish-card rounded-2xl p-6 text-center">
            <div className="text-5xl mb-3 float">🌟</div>
            <p className="font-bold text-base" style={{ color: '#3d8b1a' }}>AI가 열심히 문제를 분석하고 있어요!</p>
            <p className="text-sm mt-1 text-gray-400">잠시만 기다려주세요 (약 10~30초)</p>
            <div className="shimmer h-2 rounded-full mt-4 w-3/4 mx-auto opacity-80" />
          </div>
        )}

        {/* 결과 */}
        {result && <div id="results"><ResultDisplay result={result} /></div>}

        {/* 푸터 */}
        <footer className="text-center mt-10 pb-6">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
            <span className="twinkle" style={{ color: '#7FD14B' }}>★</span>
            <span>공주 지유의 오답노트 · AI powered by GPT-4o</span>
            <span className="twinkle-delay" style={{ color: '#7FD14B' }}>★</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
