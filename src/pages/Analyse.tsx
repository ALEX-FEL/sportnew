import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Pitch from '../components/Pitch';
import { MATCHES, heatPoints } from '../data';

const PLAYERS = [
  { id: 'p9', name: 'B. Ngono', role: 'Attaquant', num: 9, bias: [0.72, 0.45] as [number, number], km: 8.4, sprints: 21 },
  { id: 'p6', name: 'C. Mbarga', role: 'Milieu', num: 6, bias: [0.5, 0.5] as [number, number], km: 10.1, sprints: 14 },
  { id: 'p3', name: 'P. Essomba', role: 'Latéral gauche', num: 3, bias: [0.32, 0.15] as [number, number], km: 9.2, sprints: 17 },
  { id: 'p10', name: 'J. Atangana', role: 'Meneur de jeu', num: 10, bias: [0.62, 0.62] as [number, number], km: 9.6, sprints: 12 },
];

const STATS = [
  { label: 'Possession estimée', home: '54 %', away: '46 %', conf: 'Moyenne', note: 'Joueur le plus proche du ballon ; le ballon est perdu de vue 18 % du temps.' },
  { label: 'Tirs', home: '7', away: '5', conf: 'Élevée', note: 'Marquages manuels et suggestions IA validées.' },
  { label: 'Corners', home: '4', away: '3', conf: 'Élevée', note: 'Validés par l\u2019analyste.' },
  { label: 'Distance totale', home: '98,2 km', away: '95,7 km', conf: 'Moyenne', note: 'Positions projetées sur le terrain ; marge d\u2019environ 5 %.' },
  { label: 'Passes réussies', home: '—', away: '—', conf: 'Non disponible', note: 'Détection en cours de développement.' },
];

export default function Analyse() {
  const { id } = useParams();
  const match = MATCHES.find((m) => m.id === id) ?? MATCHES[0];
  const [pid, setPid] = useState(PLAYERS[0].id);
  const p = PLAYERS.find((x) => x.id === pid)!;
  const pts = useMemo(() => heatPoints(p.num * 7919, 260, p.bias), [p]);

  return (
    <div className="page">
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matchs</Link> / <Link to={`/match/${match.id}`}>{match.home.short} contre {match.away.short}</Link> / <span>Analyse</span>
      </nav>
      <h1 className="page-title">Analyse du match</h1>

      <div className="analyse-grid">
        <section className="panel" aria-labelledby="heat-title">
          <div className="panel-head">
            <h2 id="heat-title" className="panel-title">Carte de chaleur</h2>
            <label className="select">
              <span className="sr-only">Joueur</span>
              <select value={pid} onChange={(e) => setPid(e.target.value)}>
                {PLAYERS.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.num} · {x.name} ({x.role})
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Pitch label={`Carte de chaleur de ${p.name}`}>
            <defs>
              <radialGradient id="heat">
                <stop offset="0%" stopColor="#FF6A1A" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FF6A1A" stopOpacity="0" />
              </radialGradient>
            </defs>
            {pts.map(([x, y], i) => (
              <circle key={i} cx={x * 105} cy={y * 68} r="5" fill="url(#heat)" />
            ))}
          </Pitch>
          <p className="hint">Attaque de gauche à droite. Positions estimées à partir de la caméra centrale, 12 images par seconde.</p>
          <dl className="kpis">
            <div><dt>Distance estimée</dt><dd>{p.km.toLocaleString('fr-FR')} km</dd></div>
            <div><dt>Sprints</dt><dd>{p.sprints}</dd></div>
            <div><dt>Temps de jeu suivi</dt><dd>58 min</dd></div>
          </dl>
        </section>

        <section className="panel" aria-labelledby="stats-title">
          <h2 id="stats-title" className="panel-title">Statistiques d'équipe</h2>
          <table className="stats">
            <thead>
              <tr>
                <th scope="col">Mesure</th>
                <th scope="col">{match.home.short}</th>
                <th scope="col">{match.away.short}</th>
                <th scope="col">Fiabilité</th>
              </tr>
            </thead>
            <tbody>
              {STATS.map((s) => (
                <tr key={s.label}>
                  <th scope="row">
                    {s.label}
                    <small>{s.note}</small>
                  </th>
                  <td>{s.home}</td>
                  <td>{s.away}</td>
                  <td><span className={`rel rel-${s.conf === 'Élevée' ? 'hi' : s.conf === 'Moyenne' ? 'mid' : 'na'}`}>{s.conf}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
