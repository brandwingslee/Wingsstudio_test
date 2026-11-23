import { useState, type FormEvent } from 'react';
import {
  Headphones,
  MessageSquare,
  Mail,
  ChevronUp,
  X,
  Phone,
  Copy,
  Check,
  Send,
  ExternalLink,
} from 'lucide-react';
import type { FloatingMenuConfig, Inquiry } from '../types/cms';

interface FloatingQuickMenuProps {
  config: FloatingMenuConfig;
  studioPhone: string;
  studioEmail: string;
  businessHours: string;
  brandNameKo: string;
  onJumpToQuote: () => void;
  onSubmitQuickMessage: (
    inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status' | 'adminNote'>
  ) => void;
}

type ActiveQuickDialog = 'phone' | 'chat' | 'kakao' | null;

export function FloatingQuickMenu({
  config,
  studioPhone,
  studioEmail,
  businessHours,
  brandNameKo,
  onJumpToQuote,
  onSubmitQuickMessage,
}: FloatingQuickMenuProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [activeDialog, setActiveDialog] = useState<ActiveQuickDialog>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Quick Chat state
  const [chatHistory, setChatHistory] = useState<
    { sender: 'studio' | 'user'; text: string }[]
  >([
    {
      sender: 'studio',
      text: `안녕하세요, ${brandNameKo}입니다. 로고 제작이나 홈페이지 견적에 대해 궁금한 점을 편하게 남겨주세요.`,
    },
  ]);
  const [chatName, setChatName] = useState('');
  const [chatContact, setChatContact] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [chatSent, setChatSent] = useState(false);

  if (!config.enabled) return null;

  const getCircleColors = () => {
    switch (config.colorStyle) {
      case 'brand-accent':
        return {
          bg: 'var(--bw-accent)',
          fg: 'var(--bw-accent-fg)',
        };
      case 'monochrome':
        return {
          bg: '#18181B',
          fg: '#FFFFFF',
        };
      case 'kakao-yellow':
      default:
        return {
          bg: '#FFE812',
          fg: '#111114',
        };
    }
  };

  const circleStyle = getCircleColors();

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(studioPhone).catch(() => {});
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleQuickFaq = (question: string, answer: string) => {
    setChatHistory((prev) => [
      ...prev,
      { sender: 'user', text: question },
      { sender: 'studio', text: answer },
    ]);
  };

  const handleSendChat = (e: FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatHistory((prev) => [
      ...prev,
      { sender: 'user', text: msg },
      {
        sender: 'studio',
        text: '메시지가 담당 디렉터에게 접수되었습니다. 남겨주신 연락처로 빠르게 회신드리겠습니다.',
      },
    ]);
    onSubmitQuickMessage({
      name: chatName.trim() || '빠른채팅 방문자',
      company: '실시간 채팅 상담',
      email: chatContact.includes('@') ? chatContact.trim() : 'chat@brandwings.kr',
      phone: !chatContact.includes('@') && chatContact.trim() ? chatContact.trim() : '미입력',
      serviceType: '빠른 채팅 상담',
      budget: '상담 후 결정',
      message: msg,
    });
    setChatInput('');
    setChatSent(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderKakaoTalkIcon = () => (
    <svg viewBox="0 0 28 26" className="w-6 h-6" fill="currentColor" aria-hidden="true">
      <path d="M14 2C7.37 2 2 6.26 2 11.5C2 14.84 4.18 17.78 7.5 19.45L6.1 24.4C5.98 24.83 6.48 25.17 6.85 24.92L12.66 20.97C13.1 21 13.55 21 14 21C20.63 21 26 16.74 26 11.5C26 6.26 20.63 2 14 2Z" />
      <text
        x="14"
        y="13.8"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="800"
        fill={circleStyle.bg}
        fontFamily="sans-serif"
      >
        TALK
      </text>
    </svg>
  );

  const renderMenuButtons = (compact = false) => {
    const sizeClass = compact ? 'w-14 h-14' : 'w-16 h-16';
    const textClass = compact ? 'text-[10px]' : 'text-[11px]';
    return (
      <>
        <button
          type="button"
          onClick={() => setActiveDialog((prev) => (prev === 'phone' ? null : 'phone'))}
          className={`${sizeClass} rounded-full shadow-md flex flex-col items-center justify-center gap-0.5 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2`}
          style={{ backgroundColor: circleStyle.bg, color: circleStyle.fg }}
          aria-label={config.phoneLabel}
        >
          <Headphones className="w-5 h-5 stroke-[2]" />
          <span className={`${textClass} font-bold tracking-tight whitespace-nowrap`}>
            {config.phoneLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveDialog((prev) => (prev === 'chat' ? null : 'chat'))}
          className={`${sizeClass} rounded-full shadow-md flex flex-col items-center justify-center gap-0.5 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2`}
          style={{ backgroundColor: circleStyle.bg, color: circleStyle.fg }}
          aria-label={config.chatLabel}
        >
          <MessageSquare className="w-5 h-5 stroke-[2]" />
          <span className={`${textClass} font-bold tracking-tight whitespace-nowrap`}>
            {config.chatLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveDialog(null);
            setMobileExpanded(false);
            onJumpToQuote();
          }}
          className={`${sizeClass} rounded-full shadow-md flex flex-col items-center justify-center gap-0.5 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2`}
          style={{ backgroundColor: circleStyle.bg, color: circleStyle.fg }}
          aria-label={config.quoteLabel}
        >
          <Mail className="w-5 h-5 stroke-[2]" />
          <span className={`${textClass} font-bold tracking-tight whitespace-nowrap`}>
            {config.quoteLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveDialog((prev) => (prev === 'kakao' ? null : 'kakao'))}
          className={`${sizeClass} rounded-full shadow-md flex flex-col items-center justify-center gap-0.5 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2`}
          style={{ backgroundColor: circleStyle.bg, color: circleStyle.fg }}
          aria-label={config.kakaoLabel}
        >
          {renderKakaoTalkIcon()}
          <span className={`${textClass} font-bold tracking-tight whitespace-nowrap`}>
            {config.kakaoLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="맨 위로 이동"
          className="w-11 h-11 rounded-lg bg-zinc-200/95 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 shadow-sm flex items-center justify-center transition-colors mt-1"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </>
    );
  };

  return (
    <>
      {/* Desktop Right-Edge Vertical Floating Menu (matches reference screenshot) */}
      <aside
        aria-label="빠른 상담 플로팅 메뉴"
        className="fixed right-4 lg:right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2.5"
      >
        {renderMenuButtons(false)}
      </aside>

      {/* Mobile Compact Floating Menu Trigger + Expandable Drawer */}
      <div className="md:hidden fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
        {mobileExpanded && (
          <div className="flex flex-col items-center gap-2 pb-1">
            {renderMenuButtons(true)}
          </div>
        )}
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          className="h-10 px-4 rounded-full shadow-md text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          style={{ backgroundColor: circleStyle.bg, color: circleStyle.fg }}
        >
          {mobileExpanded ? <X className="w-4 h-4" /> : <Headphones className="w-4 h-4" />}
          {mobileExpanded ? '닫기' : '빠른 상담'}
        </button>
      </div>

      {/* Interactive Phone Consultation Popover */}
      {activeDialog === 'phone' && (
        <div
          className="fixed right-4 md:right-24 bottom-20 md:top-1/2 md:-translate-y-1/2 md:bottom-auto z-50 w-80 max-w-[calc(100vw-2rem)] border p-5 shadow-xl space-y-4"
          style={{
            backgroundColor: 'var(--bw-bg)',
            color: 'var(--bw-text)',
            borderColor: 'var(--bw-border)',
            borderRadius: 'var(--bw-radius-lg)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold">전화 상담 안내</span>
            <button
              type="button"
              onClick={() => setActiveDialog(null)}
              aria-label="닫기"
              className="p-1 opacity-70 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-1">
            <div className="font-display text-2xl font-bold tabular-nums tracking-tight">
              {studioPhone}
            </div>
            <p className="text-xs" style={{ color: 'var(--bw-text-muted)' }}>
              {businessHours}
            </p>
          </div>
          <div className="flex gap-2">
            <a
              href={`tel:${studioPhone.replace(/[^0-9+]/g, '')}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bw-accent)',
                color: 'var(--bw-accent-fg)',
                borderRadius: 'var(--bw-radius-sm)',
              }}
            >
              <Phone className="w-3.5 h-3.5" />
              바로 전화 걸기
            </a>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-1 px-3 py-2.5 text-xs font-semibold border"
              style={{
                borderColor: 'var(--bw-border)',
                borderRadius: 'var(--bw-radius-sm)',
              }}
            >
              {copiedPhone ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedPhone ? '복사됨' : '복사'}
            </button>
          </div>
        </div>
      )}

      {/* Interactive Live Chat Drawer */}
      {activeDialog === 'chat' && (
        <div
          className="fixed right-4 md:right-24 bottom-20 md:top-1/2 md:-translate-y-1/2 md:bottom-auto z-50 w-80 sm:w-96 max-w-[calc(100vw-2rem)] border shadow-xl overflow-hidden flex flex-col max-h-[75vh]"
          style={{
            backgroundColor: 'var(--bw-bg)',
            color: 'var(--bw-text)',
            borderColor: 'var(--bw-border)',
            borderRadius: 'var(--bw-radius-lg)',
          }}
        >
          <div
            className="px-4 py-3 border-b flex items-center justify-between"
            style={{
              backgroundColor: 'var(--bw-surface)',
              borderColor: 'var(--bw-border)',
            }}
          >
            <div>
              <div className="font-display text-sm font-bold">{brandNameKo} 실시간 상담</div>
              <div className="text-[11px]" style={{ color: 'var(--bw-text-muted)' }}>
                보통 10분 이내 디렉터 직접 답변
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveDialog(null)}
              aria-label="채팅 닫기"
              className="p-1 opacity-70 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs">
            {chatHistory.map((item, idx) => (
              <div
                key={idx}
                className={`flex ${item.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className="max-w-[85%] px-3.5 py-2.5 leading-relaxed"
                  style={{
                    backgroundColor:
                      item.sender === 'user' ? 'var(--bw-accent)' : 'var(--bw-surface)',
                    color: item.sender === 'user' ? 'var(--bw-accent-fg)' : 'var(--bw-text)',
                    borderRadius: 'var(--bw-radius-md)',
                  }}
                >
                  {item.text}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  handleQuickFaq(
                    '로고 제작 기간과 비용이 궁금해요',
                    '로고·CI 디자인은 기본 3~4주 소요되며, 280만원부터 브랜드 규모에 맞춰 진행됩니다.'
                  )
                }
                className="px-2.5 py-1.5 text-[11px] font-medium border"
                style={{
                  borderColor: 'var(--bw-border)',
                  borderRadius: 'var(--bw-radius-sm)',
                }}
              >
                로고 제작 비용·기간
              </button>
              <button
                type="button"
                onClick={() =>
                  handleQuickFaq(
                    '홈페이지 제작도 함께 가능한가요?',
                    '네, 로고·CI와 반응형 웹사이트를 통합 구축하는 올인원 런칭 패키지(6~7주)를 가장 많이 선택하십니다.'
                  )
                }
                className="px-2.5 py-1.5 text-[11px] font-medium border"
                style={{
                  borderColor: 'var(--bw-border)',
                  borderRadius: 'var(--bw-radius-sm)',
                }}
              >
                홈페이지 통합 제작
              </button>
            </div>
          </div>

          <form
            onSubmit={handleSendChat}
            className="p-3 border-t space-y-2"
            style={{ borderColor: 'var(--bw-border)' }}
          >
            {!chatSent && (
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="text"
                  value={chatName}
                  onChange={(e) => setChatName(e.target.value)}
                  placeholder="성함"
                  className="px-2.5 py-1.5 text-xs border"
                  style={{
                    backgroundColor: 'var(--bw-surface)',
                    borderColor: 'var(--bw-border)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                />
                <input
                  type="text"
                  value={chatContact}
                  onChange={(e) => setChatContact(e.target.value)}
                  placeholder="연락처 또는 이메일"
                  className="px-2.5 py-1.5 text-xs border"
                  style={{
                    backgroundColor: 'var(--bw-surface)',
                    borderColor: 'var(--bw-border)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                />
              </div>
            )}
            <div className="flex gap-1.5">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="상담 내용을 입력하세요..."
                className="flex-1 px-3 py-2 text-xs border"
                style={{
                  backgroundColor: 'var(--bw-surface)',
                  borderColor: 'var(--bw-border)',
                  borderRadius: 'var(--bw-radius-sm)',
                }}
              />
              <button
                type="submit"
                aria-label="메시지 전송"
                className="px-3 py-2 flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--bw-accent)',
                  color: 'var(--bw-accent-fg)',
                  borderRadius: 'var(--bw-radius-sm)',
                }}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* KakaoTalk Channel Consultation Popover */}
      {activeDialog === 'kakao' && (
        <div
          className="fixed right-4 md:right-24 bottom-20 md:top-1/2 md:-translate-y-1/2 md:bottom-auto z-50 w-80 max-w-[calc(100vw-2rem)] border p-5 shadow-xl space-y-4"
          style={{
            backgroundColor: 'var(--bw-bg)',
            color: 'var(--bw-text)',
            borderColor: 'var(--bw-border)',
            borderRadius: 'var(--bw-radius-lg)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold">카카오톡 1:1 상담</span>
            <button
              type="button"
              onClick={() => setActiveDialog(null)}
              aria-label="닫기"
              className="p-1 opacity-70 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
            카카오톡에서 <strong style={{ color: 'var(--bw-text)' }}>@{brandNameKo}</strong> 채널을 통해 파일·레퍼런스 이미지를 간편하게 주고받으며 상담하실 수 있습니다.
          </p>
          <div className="text-xs" style={{ color: 'var(--bw-text-muted)' }}>
            이메일 문의: {studioEmail}
          </div>
          <div className="flex gap-2">
            <a
              href={config.kakaoUrl || 'https://pf.kakao.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold bg-[#FFE812] text-[#111114]"
              style={{ borderRadius: 'var(--bw-radius-sm)' }}
            >
              카톡 채널 열기
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                setActiveDialog(null);
                onJumpToQuote();
              }}
              className="px-3 py-2.5 text-xs font-semibold border"
              style={{
                borderColor: 'var(--bw-border)',
                borderRadius: 'var(--bw-radius-sm)',
              }}
            >
              견적폼 이동
            </button>
          </div>
        </div>
      )}
    </>
  );
}
