import { useRef, useState, type ChangeEvent } from 'react';
import { Upload, Link as LinkIcon } from 'lucide-react';
import { readImageFileAsDataUrl } from '../../utils/themeHelpers';
import { ResilientImage } from '../ResilientImage';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (newValue: string) => void;
  aspectClass?: string;
  hint?: string;
}

export function ImageField({
  label,
  value,
  onChange,
  aspectClass = 'aspect-[16/9]',
  hint,
}: ImageFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState('');

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      onChange(dataUrl);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : '이미지 업로드에 실패했습니다.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{label}</span>
        {hint && <span className="text-[11px] text-zinc-500">{hint}</span>}
      </div>

      <div className={`overflow-hidden border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900 ${aspectClass} max-h-48`}>
        <ResilientImage src={value} alt={label} className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <LinkIcon className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={value.startsWith('data:') ? '(로컬 업로드 이미지 적용됨)' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/src/assets/images/... 또는 이미지 URL"
            className="w-full pl-8 pr-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
          />
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
        >
          <Upload className="w-3.5 h-3.5" />
          이미지 파일 업로드
        </button>
      </div>

      {uploadError && (
        <p className="text-xs text-red-600 dark:text-red-400">{uploadError}</p>
      )}
    </div>
  );
}
