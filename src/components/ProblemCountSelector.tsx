'use client';

interface ProblemCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

const COUNT_OPTIONS = [5, 10, 15, 20] as const;

/** 생성할 문제 개수 선택 컴포넌트 */
export default function ProblemCountSelector({ count, onChange }: ProblemCountSelectorProps) {
  return (
    <section className="mb-6">
      <h2 className="text-sm font-black mb-3 flex items-center gap-1" style={{ color: '#3d8b1a' }}>
        <span className="twinkle-delay2 text-base" style={{ color: '#7FD14B' }}>★</span> 생성할 문제 개수 <span className="twinkle text-base" style={{ color: '#7FD14B' }}>★</span>
      </h2>
      <div className="flex gap-3 justify-center flex-wrap">
        {COUNT_OPTIONS.map((option) => {
          const isSelected = count === option;
          return (
            <button
              key={option}
              onClick={() => onChange(option)}
              className="px-7 py-3 rounded-2xl font-bold text-base transition-all duration-200"
              style={isSelected ? {
                background: 'linear-gradient(135deg, #7FD14B, #a3e635)',
                border: '2px solid #7FD14B',
                boxShadow: '0 4px 16px rgba(127,209,75,0.45)',
                color: '#fff',
                transform: 'scale(1.1)',
              } : {
                background: '#f0fff4',
                border: '2px solid rgba(127,209,75,0.35)',
                color: '#3d8b1a',
              }}
              aria-pressed={isSelected}
            >
              {option}개
            </button>
          );
        })}
      </div>
    </section>
  );
}
