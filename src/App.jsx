import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import initialFlats from './data/flats.json';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BrowseFlats from './pages/BrowseFlats';
import FlatDetails from './pages/FlatDetails';
import PostFlat from './pages/PostFlat';

const STORAGE_KEY = 'sukhobrishti_user_flats_v1';

function loadUserFlats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [userFlats, setUserFlats] = useState(loadUserFlats);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userFlats));
    } catch {
      // Ignore storage quota issues for large inline image previews
    }
  }, [userFlats]);

  const allFlats = [...userFlats, ...initialFlats];

  const handleAddFlat = (newFlat) => {
    setUserFlats((prev) => [newFlat, ...prev]);
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#FAFAF8] text-stone-900">
        <Navbar totalFlats={allFlats.length} />
        <main className="w-full flex-1">
          <Routes>
            <Route path="/" element={<Home flats={allFlats} />} />
            <Route path="/browse" element={<BrowseFlats flats={allFlats} />} />
            <Route path="/flats/:id" element={<FlatDetails flats={allFlats} />} />
            <Route path="/post" element={<PostFlat onAddFlat={handleAddFlat} />} />
            <Route path="*" element={<Home flats={allFlats} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
