import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import initialFlats from './data/flats.json';
import TopAuthBar from './components/TopAuthBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BrowseFlats from './pages/BrowseFlats';
import FlatDetails from './pages/FlatDetails';
import PostFlat from './pages/PostFlat';
import Login from './pages/Login';

const STORAGE_KEY = 'sukhobrishti_user_flats_v1';
const AUTH_STORAGE_KEY = 'sukhobrishti_demo_user_v1';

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

function loadDemoUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && parsed.identifier ? parsed : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [userFlats, setUserFlats] = useState(loadUserFlats);
  const [demoUser, setDemoUser] = useState(loadDemoUser);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userFlats));
    } catch {
      // Ignore storage quota issues for large inline image previews
    }
  }, [userFlats]);

  useEffect(() => {
    try {
      if (demoUser) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(demoUser));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [demoUser]);

  const allFlats = [...userFlats, ...initialFlats];

  const handleAddFlat = (newFlat) => {
    setUserFlats((prev) => [newFlat, ...prev]);
  };

  const handleLogin = (userData) => {
    setDemoUser(userData);
  };

  const handleLogout = () => {
    setDemoUser(null);
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#FAFAF8] text-stone-900">
        <TopAuthBar user={demoUser} onLogout={handleLogout} />
        <Navbar totalFlats={allFlats.length} />
        <main className="w-full flex-1">
          <Routes>
            <Route path="/" element={<Home flats={allFlats} />} />
            <Route path="/browse" element={<BrowseFlats flats={allFlats} />} />
            <Route path="/flats/:id" element={<FlatDetails flats={allFlats} />} />
            <Route path="/post" element={<PostFlat onAddFlat={handleAddFlat} />} />
            <Route
              path="/login"
              element={
                <Login user={demoUser} onLogin={handleLogin} onLogout={handleLogout} />
              }
            />
            <Route
              path="/signup"
              element={
                <Login
                  user={demoUser}
                  onLogin={handleLogin}
                  onLogout={handleLogout}
                  initialMode="signup"
                />
              }
            />
            <Route path="*" element={<Home flats={allFlats} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
