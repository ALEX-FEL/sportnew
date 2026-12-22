import { Link } from 'react-router-dom';
import { MATCHES, SITES, fmtClock, type Match } from '../data';

const time = (iso: string) =>
  new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const day = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

export default function Dashboard() {
  const live = MATCHES.filter((m) => m.status === 'live');
  const upcoming = MATCHES.filter((m) => m.status === 'a-venir');
  const done = MATCHES.filter((m) => m.status === 'termine');
  const alerts = SITES.filter((s) => !s.edge.online || s.cameras.some((c) => c.status !== 'ok'));

  return (
    <div className="page">
      <h1 className="page-title">Matchs du jour</h1>

      {live.map((m) => (
        <LiveBoard key={m.id} m={m} />
      ))}

      {alerts.length > 0 && (
        <section className="notice" aria-labelledby="alerts-title">
          <h2 id="alerts-title">À vérifier avant les prochains matchs</h2>
          <ul>
            {alerts.map((s) => (
              <li key={s.id}>
                <strong>{s.name}</strong> :{' '}
                {!s.edge.online
                  ? `serveur du site hors ligne depuis ${s.edge.lastSync}. Vérifiez l'alimentation et la connexion.`
                  : `caméra dégradée (${s.cameras[0].fps} images/s, débit montant ${s.edge.uplinkMbps} Mbit/s). Le live passera en 720p.`}{' '}
                <Link to="/sites">Voir le site</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="two-col">
        <section aria-labelledby="up-title">
          <h2 id="up-title" className="section-title">À venir</h2>
          <ul className="fixtures">
            {upcoming.map((m) => (
              <li key={m.id}>
                <span className="fx-time">{time(m.kickoff)}</span>
                <span className="fx-teams">
                  {m.home.name} <span className="vs">contre</span> {m.away.name}
                </span>
                <span className="fx-meta">{m.field}</span>
                <button className="btn btn-ghost">Préparer la captation</button>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="done-title">
          <h2 id="done-title" className="section-title">Terminés</h2>
          <ul className="fixtures">
            {done.map((m) => (
              <li key={m.id}>
                <span className="fx-time">{day(m.kickoff)}</span>
                <span className="fx-teams">
                  {m.home.short} <b className="fx-score">{m.score[0]} – {m.score[1]}</b> {m.away.short}
                </span>
                <span className="fx-meta">{m.events.length} clips · {m.visibility === 'prive' ? 'privé' : 'public'}</span>
                <Link className="btn btn-ghost" to={`/match/${m.id}`}>Revoir le match</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function LiveBoard({ m }: { m: Match }) {
  const suggestions = m.events.filter((e) => e.status === 'suggere').length;
  return (
    <section className="board" aria-label={`Match en direct : ${m.home.name} contre ${m.away.name}`}>
      <div className="board-meta">
        <span className="live-dot">En direct</span>
        <span>{m.competition}</span>
        <span>{m.venue}, {m.field}</span>
      </div>
      <div className="board-score">
        <div className="board-team">
          <span className="swatch lg" style={{ background: m.home.color }} />
          <span className="board-name">{m.home.name}</span>
        </div>
        <div className="board-digits">
          <span>{m.score[0]}</span>
          <span className="board-clock">{fmtClock(m.clock)}</span>
          <span>{m.score[1]}</span>
        </div>
        <div className="board-team right">
          <span className="board-name">{m.away.name}</span>
          <span className="swatch lg" style={{ background: m.away.color }} />
        </div>
      </div>
      <div className="board-foot">
        <span>{m.viewers} spectateurs</span>
        <span>{m.events.length} actions marquées, dont {suggestions} suggestions de l'IA à valider</span>
        <Link to={`/match/${m.id}`} className="btn btn-bib">Ouvrir le match</Link>
      </div>
    </section>
  );
}
