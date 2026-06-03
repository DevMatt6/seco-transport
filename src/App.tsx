import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { Home } from '@/pages/Home';
import { ChiSiamo } from '@/pages/ChiSiamo';
import { Servizi } from '@/pages/Servizi';
import { Trasporti } from '@/pages/Trasporti';
import { Logistica } from '@/pages/Logistica';
import { Traslochi } from '@/pages/Traslochi';
import { Corriere } from '@/pages/Corriere';
import { Magazzini } from '@/pages/Magazzini';
import { Contatti } from '@/pages/Contatti';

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
            <Route path="/servizi" element={<Servizi />} />
            <Route path="/servizi/trasporti" element={<Trasporti />} />
            <Route path="/servizi/logistica" element={<Logistica />} />
            <Route path="/servizi/traslochi" element={<Traslochi />} />
            <Route path="/servizi/corriere" element={<Corriere />} />
            <Route path="/servizi/magazzini" element={<Magazzini />} />
            <Route path="/contatti" element={<Contatti />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
