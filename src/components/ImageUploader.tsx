'use client';

import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { logger } from '@/utils/logger';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  uploadedImage: File | null;
}

/** 문제 사진 업로드 컴포넌트 */
export default function ImageUploader({ onImageUpload, uploadedImage }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  /** 파일을 처리하고 미리보기를 생성합니다 */
  const handleFile = (file: File): void => {
    if (!file.type.startsWith('image/')) {
      logger.warn('이미지 파일이 아닌 파일 업로드 시도', { type: file.type });
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
    onImageUpload(file);
    logger.info('이미지 업로드 완료', { name: file.name });
  };

  /** 드롭 이벤트 처리 */
  const handleDrop = (e: DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  /** 파일 인풋 변경 처리 */
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <section className="mb-6">
      <h2 className="text-sm font-black mb-3 flex items-center gap-1" style={{ color: '#3d8b1a' }}>
        <span className="twinkle-delay text-base" style={{ color: '#7FD14B' }}>🪽</span> 문제 사진 업로드 <span className="twinkle text-base" style={{ color: '#7FD14B' }}>🪽</span>
      </h2>
      <div
        className="relative border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all duration-200"
        style={isDragging
          ? { borderColor: '#7FD14B', background: 'rgba(127,209,75,0.12)', transform: 'scale(1.01)' }
          : preview
            ? { borderColor: '#7FD14B', background: '#f0fff4' }
            : { borderColor: 'rgba(127,209,75,0.4)', background: '#f7fff3' }
        }
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
      >
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleChange} />

        {preview ? (
          <div className="space-y-3">
            <div className="relative inline-block">
              <img src={preview} alt="업로드된 문제 사진"
                className="max-h-64 mx-auto rounded-xl object-contain no-drag"
                style={{ border: '2px solid rgba(127,209,75,0.4)' }} />
              <div className="absolute top-2 right-2 text-xs px-2 py-1 rounded-full font-bold"
                style={{ background: '#7FD14B', color: '#fff' }}>
                ✦ 완료
              </div>
            </div>
            {uploadedImage && <p className="text-xs text-gray-400">{uploadedImage.name}</p>}
            <p className="text-sm font-bold" style={{ color: '#7FD14B' }}>클릭하여 다른 사진으로 교체</p>
          </div>
        ) : (
          <div className="space-y-3 py-4">
            <div className="text-5xl">📸</div>
            <div>
              <p className="font-semibold text-sm" style={{ color: '#3d8b1a' }}>여기에 문제 사진을 드래그하거나</p>
              <p className="font-black text-base mt-1" style={{ color: '#7FD14B' }}>클릭하여 업로드하세요 ✦</p>
            </div>
            <p className="text-xs px-4 py-1 rounded-full inline-block"
              style={{ background: 'rgba(127,209,75,0.12)', color: '#3d8b1a', border: '1px solid rgba(127,209,75,0.3)' }}>
              JPG · PNG · HEIC · WEBP 지원
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
