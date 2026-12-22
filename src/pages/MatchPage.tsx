import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Player, { type PlayerHandle } from '../components/Player';
import Timeline from '../components/Timeline';
import {
  CLIP_WINDOW,
  DEMO_STREAM,
  EVENT_LABEL,
  MATCHES,
  fmtClock,
  fmtMinute,
  type EventKind,
  type MatchEvent,
} from '../data';

const MARK_BUTTONS: EventKind[] = ['but', 'tir', 'corner', 'coup-franc', 'faute', 'action'];
const DEMO_VIDEO_LENGTH = 596; // durée du flux de démonstration, en secondes

export default function MatchPage() {
  const { id } = useParams();
  const base = MATCHES.find((m) => m.id === id) ?? MATCHES[0];
  const [events, setEvents] = useState<MatchEvent[]>(base.events);
  const [clock, setClock] = useState(base.clock);
  const [score, setScore] = useState<[number, number]>(base.score);
  const [team, setTeam] = useState<'home' | 'away'>('home');
  const [selected, setSelected] = useState<string>();
  const [toast, setToast] = useState<string | null>(null);
  const player = useRef<PlayerHandle>(null);
  const isLive = base.status === 'live';

  useEffect(() => {
    setEvents(base.events);
    setClock(base.clock);
    setScore(base.score);
  }, [base]);

  useEffect(() => {
    if (!isLive) return;
    const t = setInterval(() => setClock((c) => c + 1), 1000);
    return () => clearInterval(t);
  }, [isLive]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const mark = (kind: EventKind) => {
    const e: MatchEvent = {
      id: `n${Date.now()}`,
      kind,
      minute: clock,
      team,
      source: 'manuel',
      status: 'confirme',
      clip: 'en-cours',
    };
    setEvents((list) => [...list, e]);
    if (kind === 'but') setScore(([h, a]) => (team === 'home' ? [h + 1, a] : [h, a + 1]));
    const [, post] = CLIP_WINDOW[kind];
    setToast(`${EVENT_LABEL[kind]} marqué à la ${fmtMinute(clock)} minute. Clip prêt dans ${post} s.`);
    // Simule l'attente du post-roll puis la découpe sur le serveur du site
    setTimeout(() => {
      setEvents((list) => list.map((x) => (x.id === e.id ? { ...x, clip: 'pret' } : x)));
      setToast(`Clip « ${EVENT_LABEL[kind]} ${fmtMinute(e.minute)} » prêt.`);
    }, (post + 2) * 1000);
  };

  const open = (e: MatchEvent) => {
    setSelected(e.id);
    const [pre] = CLIP_WINDOW[e.kind];
    player.current?.seek((e.minute - pre) % DEMO_VIDEO_LENGTH);
  };

  const review = (id: string, status: 'confirme' | 'rejete') =>
    setEvents((list) => list.map((x) => (x.id === id ? { ...x, status } : x)));

  const suggestions = events.filter((e) => e.status === 'suggere');
  const confirmed = events.filter((e) => e.status === 'confirme').sort((a, b) => b.minute - a.minute);
  const teamOf = (t: 'home' | 'away') => (t === 'home' ? base.home : base.away);

  return (
    <div className="page match">
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <Link to="/">Matchs</Link> / <span>{base.home.short} contre {base.away.short}</span>
      </nav>

      <div className="match-grid">
        <div className="match-main">
          <div className="scorestrip">
            <span className="swatch" style={{ background: base.home.color }} />
            <span className="ss-name">{base.home.name}</span>
            <span className="ss-score">{score[0]} – {score[1]}</span>
            <span className="ss-name">{base.away.name}</span>
            <span className="swatch" style={{ background: base.away.color }} />
            <span className="ss-clock" aria-live="off">{isLive ? fmtClock(clock) : 'Terminé'}</span>
          </div>
          <Player ref={player} src={DEMO_STREAM} live={isLive} />
          <Timeline match={{ ...base, events }} clock={clock} selected={selected} onSelect={open} />
          <p className="hint">Cliquez sur un repère pour revoir l'action. Les repères en pointillés sont des suggestions de l'IA.</p>
        </div>

        <aside className="match-side">
          {isLive && (
            <section className="panel" aria-labelledby="mark-title">
              <h2 id="mark-title" className="panel-title">Marquer une action</h2>
              <div className="seg team-switch" role="group" aria-label="Équipe concernée">
                <button aria-pressed={team === 'home'} onClick={() => setTeam('home')}>
                  <span className="swatch" style={{ background: base.home.color }} /> {base.home.short}
                </button>
                <button aria-pressed={team === 'away'} onClick={() => setTeam('away')}>
                  <span className="swatch" style={{ background: base.away.color }} /> {base.away.short}
                </button>
              </div>
              <div className="mark-grid">
                {MARK_BUTTONS.map((k) => (
                  <button key={k} className={`mark-btn k-${k}`} onClick={() => mark(k)}>
                    {EVENT_LABEL[k]}
                    <small>−{CLIP_WINDOW[k][0]} s / +{CLIP_WINDOW[k][1]} s</small>
                  </button>
                ))}
              </div>
            </section>
          )}

          {suggestions.length > 0 && (
            <section className="panel" aria-labelledby="ia-title">
              <h2 id="ia-title" className="panel-title">Suggestions de l'IA ({suggestions.length})</h2>
              <ul className="evlist">
                {suggestions.map((e) => (
                  <li key={e.id} className={selected === e.id ? 'is-active' : ''}>
                    <button className="ev-open" onClick={() => open(e)}>
                      <span className={`ev-tag k-${e.kind}`}>{EVENT_LABEL[e.kind]}</span>
                      <span>{fmtMinute(e.minute)} · {teamOf(e.team).short}</span>
                      <Confidence v={e.confidence ?? 0} />
                    </button>
                    <div className="ev-actions">
                      <button className="btn btn-sm" onClick={() => review(e.id, 'confirme')}>Valider</button>
                      <button className="btn btn-sm btn-ghost" onClick={() => review(e.id, 'rejete')}>Rejeter</button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="panel" aria-labelledby="clips-title">
            <h2 id="clips-title" className="panel-title">Clips ({confirmed.length})</h2>
            <ul className="evlist">
              {confirmed.map((e) => (
                <li key={e.id} className={selected === e.id ? 'is-active' : ''}>
                  <button className="ev-open" onClick={() => open(e)} disabled={e.clip !== 'pret'}>
                    <span className={`ev-tag k-${e.kind}`}>{EVENT_LABEL[e.kind]}</span>
                    <span>
                      {fmtMinute(e.minute)} · {teamOf(e.team).short}
                      {e.player ? ` · ${e.player}` : ''}
                    </span>
                    <span className="ev-state">
                      {e.clip === 'pret' ? (e.source === 'ia' ? 'IA, validé' : 'Prêt') : 'Découpe…'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <div className="toast" role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}

function Confidence({ v }: { v: number }) {
  const pct = Math.round(v * 100);
  return (
    <span className="conf" title={`Confiance ${pct} %`}>
      <span className="conf-bar"><span style={{ width: `${pct}%` }} /></span>
      {pct} %
    </span>
  );
}
