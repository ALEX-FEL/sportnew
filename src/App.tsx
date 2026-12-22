import { NavLink, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import MatchPage from './pages/MatchPage';
import Analyse from './pages/Analyse';
import Sites from './pages/Sites';

export default function App() {
  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Coach, accueil">
          <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
            <rect x="3" y="7" width="26" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <line x1="16" y1="7" x2="16" y2="25" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="16" cy="16" r="3.4" fill="var(--bib)" />
          </svg>
          <span>Coach</span>
        </NavLink>
        <nav className="mainnav" aria-label="Navigation principale">
          <NavLink to="/" end>Matchs</NavLink>
          <NavLink to="/analyse/esy-etd">Analyse</NavLink>
          <NavLink to="/sites">Sites et caméras</NavLink>
        </nav>
        <div className="org">
          <span className="org-name">Ligue du Centre</span>
          <span className="avatar" aria-hidden="true">NC</span>
        </div>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/match/:id" element={<MatchPage />} />
          <Route path="/analyse/:id" element={<Analyse />} />
          <Route path="/sites" element={<Sites />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>
      <footer className="foot">Maquette — données fictives. Flux vidéo de démonstration fourni par Mux.</footer>
    </div>
  );
}
