import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root')!);

// PRINT WINGS is the default site. The earlier BRANDWINGS studio site and its
// CMS are kept unchanged and open with ?brandwings in the URL.
if (new URLSearchParams(window.location.search).has('brandwings')) {
  const fonts = document.createElement('link');
  fonts.rel = 'stylesheet';
  fonts.href =
    'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Gowun+Batang:wght@400;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+KR:wght@300;400;500;600;700;800&family=Noto+Serif+KR:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
  document.head.appendChild(fonts);
  Promise.all([import('./App.tsx'), import('./index.css')]).then(([{ default: App }]) => root.render(<App />));
} else {
  Promise.all([import('./printwings/PrintWingsSite.tsx'), import('./printwings/printwings.css')]).then(([{ default: Site }]) =>
    root.render(<Site />),
  );
}
