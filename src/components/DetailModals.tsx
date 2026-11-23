import { useEffect, useState } from 'react';
import { X, ArrowUpRight, Check, Share2 } from 'lucide-react';
import type { BlogPost, PortfolioItem } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onInquireService: (title: string) => void;
}

export function PortfolioModal({ item, onClose, onInquireService }: PortfolioModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto border"
        style={{
          backgroundColor: 'var(--bw-bg)',
          color: 'var(--bw-text)',
          borderColor: 'var(--bw-border)',
          borderRadius: 'var(--bw-radius-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b"
          style={{
            backgroundColor: 'var(--bw-bg)',
            borderColor: 'var(--bw-border)',
          }}
        >
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--bw-text-muted)' }}>
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.year}</span>
            <span aria-hidden="true">·</span>
            <span>{item.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="p-2 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--bw-text)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-10 space-y-8">
          <div className="space-y-3">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-balance">
              {item.title}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
              {item.summary}
            </p>
          </div>

          <div
            className="overflow-hidden border aspect-[16/10]"
            style={{
              borderColor: 'var(--bw-border)',
              borderRadius: 'var(--bw-radius-md)',
            }}
          >
            <ResilientImage
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y"
            style={{ borderColor: 'var(--bw-border)' }}
          >
            <div>
              <div className="text-xs mb-1" style={{ color: 'var(--bw-text-muted)' }}>
                클라이언트
              </div>
              <div className="font-semibold">{item.client}</div>
            </div>
            <div>
              <div className="text-xs mb-1" style={{ color: 'var(--bw-text-muted)' }}>
                핵심 성과 지표
              </div>
              <div className="font-semibold tabular-nums" style={{ color: 'var(--bw-accent)' }}>
                {item.impactMetric}
              </div>
            </div>
            <div>
              <div className="text-xs mb-1" style={{ color: 'var(--bw-text-muted)' }}>
                주요 산출물
              </div>
              <div className="text-sm leading-relaxed">
                {item.deliverables.join(' · ')}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold tracking-tight">
                과제 및 배경 (Challenge)
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
                {item.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold tracking-tight">
                해결 전략 (Solution)
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
                {item.solution}
              </p>
            </div>
          </div>

          {item.tags && item.tags.length > 0 && (
            <div
              className="pt-4 border-t text-xs flex flex-wrap items-center gap-2"
              style={{ borderColor: 'var(--bw-border)', color: 'var(--bw-text-muted)' }}
            >
              <span>카테고리 태그:</span>
              <span>{item.tags.map((t) => `#${t}`).join(' · ')}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                onInquireService(`${item.category} (${item.title} 참고)`);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-transform active:scale-[0.99] whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bw-accent)',
                color: 'var(--bw-accent-fg)',
                borderRadius: 'var(--bw-radius-sm)',
              }}
            >
              유사 프로젝트 견적 문의
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium border whitespace-nowrap shrink-0"
              style={{
                borderColor: 'var(--bw-border)',
                color: 'var(--bw-text)',
                borderRadius: 'var(--bw-radius-sm)',
              }}
            >
              목록으로 돌아가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PostReaderModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export function PostReaderModal({ post, onClose }: PostReaderModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!post) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [post, onClose]);

  if (!post) return null;

  const handleCopyShare = () => {
    const shareText = `${post.title} - ${window.location.origin}/#${post.slug}`;
    navigator.clipboard?.writeText(shareText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
    >
      <article
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto border"
        style={{
          backgroundColor: 'var(--bw-bg)',
          color: 'var(--bw-text)',
          borderColor: 'var(--bw-border)',
          borderRadius: 'var(--bw-radius-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b"
          style={{
            backgroundColor: 'var(--bw-bg)',
            borderColor: 'var(--bw-border)',
          }}
        >
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--bw-text-muted)' }}>
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0"
              style={{
                borderColor: 'var(--bw-border)',
                color: 'var(--bw-text)',
                borderRadius: 'var(--bw-radius-sm)',
              }}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              {copied ? '링크 복사됨' : '공유하기'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="창 닫기"
              className="p-2 transition-opacity hover:opacity-70"
              style={{ color: 'var(--bw-text)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-6">
          <header className="space-y-3">
            <h2 className="font-display text-2xl md:text-3xl font-bold leading-snug tracking-tight text-balance">
              {post.title}
            </h2>
            <p className="text-sm" style={{ color: 'var(--bw-text-muted)' }}>
              작성: {post.author}
            </p>
          </header>

          {post.coverImageUrl && (
            <div
              className="overflow-hidden border aspect-[16/9]"
              style={{
                borderColor: 'var(--bw-border)',
                borderRadius: 'var(--bw-radius-md)',
              }}
            >
              <ResilientImage
                src={post.coverImageUrl}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <p
            className="text-base font-medium leading-relaxed py-4 border-y"
            style={{ borderColor: 'var(--bw-border)' }}
          >
            {post.excerpt}
          </p>

          <div className="space-y-5 text-[15px] leading-[1.8]" style={{ color: 'var(--bw-text)' }}>
            {post.content.split('\n\n').map((para, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {para}
              </p>
            ))}
          </div>

          {post.tags.length > 0 && (
            <div
              className="pt-6 border-t text-xs flex flex-wrap items-center gap-2"
              style={{ borderColor: 'var(--bw-border)', color: 'var(--bw-text-muted)' }}
            >
              <span>키워드:</span>
              <span>{post.tags.map((t) => `#${t}`).join(' · ')}</span>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
