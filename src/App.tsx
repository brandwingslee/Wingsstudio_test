import { useEffect, useState } from 'react';
import { DEFAULT_CMS_STATE } from './data/defaultCmsState';
import type { CmsState, Inquiry } from './types/cms';
import { applyThemeToDocument, syncDocumentSeo } from './utils/themeHelpers';
import { PublicSite } from './components/PublicSite';
import { AdminDashboard } from './components/admin/AdminDashboard';

const STORAGE_KEY = 'brandwings_cms_v1';

function loadInitialCms(): CmsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CMS_STATE;
    const parsed = JSON.parse(raw) as Partial<CmsState>;
    const rawPortfolio = Array.isArray(parsed.portfolio)
      ? parsed.portfolio
      : DEFAULT_CMS_STATE.portfolio;
    const normalizedPortfolio = rawPortfolio.map((item) => {
      const defaultMatch = DEFAULT_CMS_STATE.portfolio.find((d) => d.id === item.id);
      return {
        ...item,
        tags: Array.isArray(item.tags)
          ? item.tags
          : defaultMatch?.tags || [item.category],
      };
    });
    return {
      theme: { ...DEFAULT_CMS_STATE.theme, ...parsed.theme },
      content: { ...DEFAULT_CMS_STATE.content, ...parsed.content },
      portfolio: normalizedPortfolio,
      logoShowcase: Array.isArray(parsed.logoShowcase)
        ? parsed.logoShowcase
        : DEFAULT_CMS_STATE.logoShowcase,
      floatingMenu: {
        ...DEFAULT_CMS_STATE.floatingMenu,
        ...parsed.floatingMenu,
      },
      posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_CMS_STATE.posts,
      seo: { ...DEFAULT_CMS_STATE.seo, ...parsed.seo },
      socials: Array.isArray(parsed.socials) ? parsed.socials : DEFAULT_CMS_STATE.socials,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : DEFAULT_CMS_STATE.inquiries,
      lastUpdated: parsed.lastUpdated || DEFAULT_CMS_STATE.lastUpdated,
    };
  } catch {
    return DEFAULT_CMS_STATE;
  }
}

export default function App() {
  const [cms, setCms] = useState<CmsState>(loadInitialCms);
  const [viewMode, setViewMode] = useState<'public' | 'admin'>('public');
  const [adminInitialTab, setAdminInitialTab] = useState<string>('overview');

  useEffect(() => {
    applyThemeToDocument(cms.theme);
  }, [cms.theme]);

  useEffect(() => {
    syncDocumentSeo(cms.seo, cms.content);
  }, [cms.seo, cms.content]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cms));
    } catch {
      // Ignore storage quota errors if oversized image data URL is uploaded
    }
  }, [cms]);

  const updateCms = (updater: (prev: CmsState) => CmsState) => {
    setCms((prev) => ({
      ...updater(prev),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const handleSubmitInquiry = (
    payload: Omit<Inquiry, 'id' | 'createdAt' | 'status' | 'adminNote'>
  ) => {
    const now = new Date();
    const formatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(
      2,
      '0'
    )}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newInquiry: Inquiry = {
      ...payload,
      id: `inq-${Date.now()}`,
      createdAt: formatted,
      status: 'new',
      adminNote: '',
    };

    updateCms((prev) => ({
      ...prev,
      inquiries: [newInquiry, ...prev.inquiries],
    }));
  };

  const handleOpenAdmin = (tab = 'overview') => {
    setAdminInitialTab(tab);
    setViewMode('admin');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleResetDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCms({ ...DEFAULT_CMS_STATE, lastUpdated: new Date().toISOString() });
  };

  if (viewMode === 'admin') {
    return (
      <AdminDashboard
        cms={cms}
        initialTab={adminInitialTab}
        onUpdateCms={updateCms}
        onResetDefaults={handleResetDefaults}
        onExitToSite={() => {
          setViewMode('public');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    );
  }

  return (
    <PublicSite
      cms={cms}
      onOpenAdmin={handleOpenAdmin}
      onSubmitInquiry={handleSubmitInquiry}
    />
  );
}
