import type { CmsState, RadiusScale, SeoConfig, SiteContent, ThemeConfig } from '../types/cms';

export function getContrastForeground(hexColor: string): string {
  const cleaned = hexColor.replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return '#FFFFFF';
  }
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const toLin = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const luminance = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  return luminance > 0.45 ? '#111114' : '#FFFFFF';
}

export function getRadiusValues(scale: RadiusScale) {
  switch (scale) {
    case 'sharp':
      return { sm: '0px', md: '2px', lg: '4px' };
    case 'soft':
      return { sm: '8px', md: '14px', lg: '22px' };
    case 'architectural':
    default:
      return { sm: '4px', md: '8px', lg: '14px' };
  }
}

export function applyThemeToDocument(theme: ThemeConfig): void {
  const root = document.documentElement;
  if (theme.mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  const radii = getRadiusValues(theme.radiusScale);
  root.style.setProperty('--bw-bg', theme.bgColor);
  root.style.setProperty('--bw-surface', theme.surfaceColor);
  root.style.setProperty('--bw-surface-alt', theme.surfaceAltColor);
  root.style.setProperty('--bw-text', theme.textColor);
  root.style.setProperty('--bw-text-muted', theme.mutedTextColor);
  root.style.setProperty('--bw-border', theme.borderColor);
  root.style.setProperty('--bw-accent', theme.accentColor);
  root.style.setProperty('--bw-accent-fg', getContrastForeground(theme.accentColor));
  root.style.setProperty('--bw-font-display', theme.displayFont);
  root.style.setProperty('--bw-font-body', theme.bodyFont);
  root.style.setProperty('--bw-base-size', `${theme.baseFontSize}px`);
  root.style.setProperty('--bw-radius-sm', radii.sm);
  root.style.setProperty('--bw-radius-md', radii.md);
  root.style.setProperty('--bw-radius-lg', radii.lg);
}

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function syncDocumentSeo(seo: SeoConfig, content: SiteContent): void {
  document.title = seo.siteTitle || `${content.brandNameKo} | ${content.brandNameEn}`;

  setMetaTag('meta[name="description"]', 'name', 'description', seo.metaDescription);
  setMetaTag('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
  setMetaTag(
    'meta[name="robots"]',
    'name',
    'robots',
    seo.allowIndexing ? 'index, follow' : 'noindex, nofollow'
  );

  setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle || seo.siteTitle);
  setMetaTag(
    'meta[property="og:description"]',
    'property',
    'og:description',
    seo.ogDescription || seo.metaDescription
  );
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', seo.organizationName);
  if (seo.ogImageUrl) {
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', seo.ogImageUrl);
  }

  const resolvedUrl =
    seo.canonicalUrl && seo.canonicalUrl.startsWith('http')
      ? seo.canonicalUrl
      : window.location.origin + window.location.pathname;
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', resolvedUrl);

  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', resolvedUrl);

  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', seo.twitterCard);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.ogTitle || seo.siteTitle);
  setMetaTag(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    seo.ogDescription || seo.metaDescription
  );

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'DesignAgency',
    name: seo.organizationName || content.brandNameKo,
    description: seo.metaDescription,
    url: resolvedUrl,
    email: content.studioEmail,
    telephone: content.studioPhone,
    priceRange: seo.priceRange || '₩₩₩',
    address: {
      '@type': 'PostalAddress',
      streetAddress: content.studioAddress,
      addressLocality: seo.organizationCity || '서울특별시',
      addressCountry: 'KR',
    },
  };

  let ldScript = document.getElementById('brandwings-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'brandwings-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(schemaData, null, 2);
}

export function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('이미지 파일(PNG, JPG, WEBP, SVG)만 업로드할 수 있습니다.'));
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      reject(new Error('이미지 용량은 4MB 이하로 업로드해 주세요.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('이미지를 읽는 중 오류가 발생했습니다.'));
      }
    };
    reader.onerror = () => reject(new Error('파일을 읽을 수 없습니다.'));
    reader.readAsDataURL(file);
  });
}

export function calculateSeoScore(state: CmsState): { score: number; checks: { label: string; passed: boolean; hint: string }[] } {
  const { seo, posts } = state;
  const publishedPosts = posts.filter((p) => p.status === 'published');
  const checks = [
    {
      label: '사이트 타이틀 길이 (20–65자)',
      passed: seo.siteTitle.trim().length >= 20 && seo.siteTitle.trim().length <= 65,
      hint: `현재 ${seo.siteTitle.trim().length}자`,
    },
    {
      label: '메타 설명 최적화 (80–160자)',
      passed: seo.metaDescription.trim().length >= 80 && seo.metaDescription.trim().length <= 160,
      hint: `현재 ${seo.metaDescription.trim().length}자`,
    },
    {
      label: '오픈그래프(OG) 이미지 & 소셜 문구',
      passed: Boolean(seo.ogTitle.trim() && seo.ogDescription.trim() && seo.ogImageUrl.trim()),
      hint: seo.ogImageUrl ? '썸네일 연결됨' : '썸네일 미설정',
    },
    {
      label: '검색엔진 색인 허용(Indexing)',
      passed: seo.allowIndexing,
      hint: seo.allowIndexing ? '허용됨' : '차단됨',
    },
    {
      label: '발행 게시글 개별 SEO 태그 완성도',
      passed: publishedPosts.length > 0 && publishedPosts.every((p) => p.seoTitle.trim() && p.seoDescription.trim()),
      hint: `${publishedPosts.filter((p) => p.seoTitle.trim() && p.seoDescription.trim()).length}/${publishedPosts.length}건 완료`,
    },
  ];
  const passedCount = checks.filter((c) => c.passed).length;
  return {
    score: Math.round((passedCount / checks.length) * 100),
    checks,
  };
}
