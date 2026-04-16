import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { Home } from '@/pages/Home';
import { ChiSiamo } from '@/pages/ChiSiamo';
import { BusinessSquare } from '@/pages/BusinessSquare';
import { Sanita } from '@/pages/Sanita';
import { Sostenibilita } from '@/pages/Sostenibilita';
import { Servizi } from '@/pages/Servizi';
import { Eventi } from '@/pages/Eventi';
import { Contatti } from '@/pages/Contatti';
import { Blog } from '@/pages/Blog';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chi-siamo" element={<ChiSiamo />} />
            <Route path="/business-square" element={<BusinessSquare />} />
            <Route path="/sanita" element={<Sanita />} />
            <Route path="/sostenibilita" element={<Sostenibilita />} />
            <Route path="/servizi" element={<Servizi />} />
            <Route path="/eventi" element={<Eventi />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contatti" element={<Contatti />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
