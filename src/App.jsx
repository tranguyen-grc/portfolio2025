import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { GlassSystemProvider } from 'open-glass-ui';
import Work from './pages/Work';
import Archive from './pages/Fun';
import About from './pages/About';
import Guestbook from './pages/Guestbook';
import GuestbookReview from './pages/GuestbookReview';
import NotFound from './pages/NotFound';
import { preloadPhotos } from './components/photos';
import { useTheme } from './theme';
import ScrollToTop from './components/ScrollToTop';
import Bespoke from './pages/BespokeApp';
import Gemlato from './pages/Gemlato';
import CNT from './pages/CNT';

// Glass tinted with the site's warm gray, or smoked in the dark theme
const glassThemes = {
  light: {
    appearance: 'light',
    style: { color: 'inherit' },
    theme: { glass: { tint: '#d1d2cc', opacity: 1.4, lensing: 0.6, shadow: 0.7 } },
  },
  dark: {
    appearance: 'dark',
    style: { color: 'inherit' },
    theme: { glass: { tint: '#3a3c33', opacity: 1.4, lensing: 0.6, shadow: 0.7 } },
  },
};

function App() {
  const theme = useTheme();

  // Once the first page has loaded, fetch the About photos so they're ready when it opens
  useEffect(() => {
    if (document.readyState === 'complete') {
      preloadPhotos();
      return;
    }
    window.addEventListener('load', preloadPhotos, { once: true });
    return () => window.removeEventListener('load', preloadPhotos);
  }, []);

  return (
    <GlassSystemProvider theme={glassThemes[theme]}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Work />} />
        <Route path="/fun" element={<Archive />} />
        <Route path="/about" element={<About />} />
        <Route path="/bespoke" element={<Bespoke />} />
        <Route path="/gemlato" element={<Gemlato />} />
        <Route path="/cnt" element={<CNT />} />
        <Route path="/guestbook" element={<Guestbook />} />
        <Route path="/guestbook/review" element={<GuestbookReview />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </GlassSystemProvider>
  );
}

export default App;
