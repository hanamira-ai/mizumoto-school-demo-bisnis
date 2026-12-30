import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { DemoRibbon } from './components/DemoRibbon';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { RouteFocusManager } from './components/RouteFocusManager';
import { ACTIVE_PACKAGE } from './config/site';
import { BerandaPage } from './pages/BerandaPage';
import { FasilitasPage } from './pages/FasilitasPage';
import { GaleriPage } from './pages/GaleriPage';
import { KontakPage } from './pages/KontakPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PendaftaranPage } from './pages/PendaftaranPage';
import { ProfilPage } from './pages/ProfilPage';
import { ProgramPage } from './pages/ProgramPage';

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.theme = ACTIVE_PACKAGE;
  }, []);

  return (
    <BrowserRouter>
      <RouteFocusManager />
      <div className="flex min-h-screen flex-col bg-background text-text">
        <DemoRibbon />
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<BerandaPage />} />
            <Route path="/profil" element={<ProfilPage />} />
            <Route path="/program" element={<ProgramPage />} />
            <Route path="/fasilitas" element={<FasilitasPage />} />
            <Route path="/galeri" element={<GaleriPage />} />
            <Route path="/pendaftaran" element={<PendaftaranPage />} />
            <Route path="/kontak" element={<KontakPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}
