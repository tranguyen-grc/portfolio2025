import { Routes, Route } from 'react-router-dom';
import { GlassSystemProvider } from 'open-glass-ui';
import Work from './pages/Work';
import Archive from './pages/Fun';
import About from './pages/About';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import Bespoke from './pages/BespokeApp';
import Gemlato from './pages/Gemlato';
import CNT from './pages/CNT';

// Glass tinted with the site's warm gray (--text-mediumgray)
const glassTheme = {
  appearance: 'light',
  style: { color: 'inherit' },
  theme: { glass: { tint: '#d1d2cc', opacity: 1.4, lensing: 0.6, shadow: 0.7 } },
};

function App() {
  return (
    <GlassSystemProvider theme={glassTheme}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Work />} />
        <Route path="/fun" element={<Archive />} />
        <Route path="/about" element={<About />} />
        <Route path="/bespoke" element={<Bespoke />} />
        <Route path="/gemlato" element={<Gemlato />} />
        <Route path="/cnt" element={<CNT />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </GlassSystemProvider>
  );
}

export default App;
