'use client';

import { Subject } from '@/types';

interface SubjectSelectorProps {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; emoji: string }[] = [
  { name: '국어', emoji: '📖' },
  { name: '영어', emoji: '🌎' },
  { name: '수학', emoji: '📐' },
  { name: '과학', emoji: '🔬' },
  { name: '역사', emoji: '🏛️' },
];

/** 과목 선택 버튼 컴포넌트 */
export default function SubjectSelector({ selected, onSelect }: SubjectSelectorProps) {
  return (
    <section className="mb-6">
      <h2 className="text-sm font-black mb-3 flex items-center gap-1" style={{ color: '#3d8b1a' }}>
        <span className="twinkle text-base" style={{ color: '#7FD14B' }}>✦</span> 과목 선택 <span className="twinkle-delay text-base" style={{ color: '#7FD14B' }}>✦</span>
      </h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {SUBJECTS.map((subject) => {
          const isSelected = selected === subject.name;
          return (
            <button
              key={subject.name}
              onClick={() => onSelect(subject.name)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all duration-200"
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
              <span>{subject.emoji}</span>
              <span>{subject.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
