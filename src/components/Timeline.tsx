import { EVENT_LABEL, fmtMinute, type Match, type MatchEvent } from '../data';

interface Props {
  match: Match;
  clock: number;
  selected?: string;
  onSelect: (e: MatchEvent) => void;
}

const DURATION = 90 * 60;

export default function Timeline({ match, clock, selected, onSelect }: Props) {
  const pct = (s: number) => `${Math.min(100, (s / DURATION) * 100)}%`;
  const visible = match.events.filter((e) => e.status !== 'rejete');

  return (
    <div className="timeline" aria-label="Chronologie du match">
      <div className="tl-team tl-home">
        <span className="swatch" style={{ background: match.home.color }} />
        {match.home.short}
      </div>
      <div className="tl-track">
        <div className="tl-lane tl-lane-home">
          {visible
            .filter((e) => e.team === 'home')
            .map((e) => (
              <Marker key={e.id} e={e} left={pct(e.minute)} active={selected === e.id} onSelect={onSelect} />
            ))}
        </div>
        <div className="tl-line">
          <div className="tl-played" style={{ width: pct(clock) }} />
          <div className="tl-half" style={{ left: '50%' }} aria-hidden="true" />
          <div className="tl-now" style={{ left: pct(clock) }} aria-hidden="true" />
        </div>
        <div className="tl-lane tl-lane-away">
          {visible
            .filter((e) => e.team === 'away')
            .map((e) => (
              <Marker key={e.id} e={e} left={pct(e.minute)} active={selected === e.id} onSelect={onSelect} />
            ))}
        </div>
        <div className="tl-scale" aria-hidden="true">
          <span style={{ left: '0%' }}>0'</span>
          <span style={{ left: '25%' }}>22'</span>
          <span style={{ left: '50%' }}>Mi-temps</span>
          <span style={{ left: '75%' }}>67'</span>
          <span style={{ left: '100%' }}>90'</span>
        </div>
      </div>
      <div className="tl-team tl-away">
        <span className="swatch" style={{ background: match.away.color }} />
        {match.away.short}
      </div>
    </div>
  );
}

function Marker({ e, left, active, onSelect }: { e: MatchEvent; left: string; active: boolean; onSelect: (e: MatchEvent) => void }) {
  return (
    <button
      className={`marker k-${e.kind} ${e.status === 'suggere' ? 'is-suggested' : ''} ${active ? 'is-active' : ''}`}
      style={{ left }}
      onClick={() => onSelect(e)}
      title={`${EVENT_LABEL[e.kind]} · ${fmtMinute(e.minute)}`}
      aria-label={`${EVENT_LABEL[e.kind]} à la ${fmtMinute(e.minute)} minute${e.status === 'suggere' ? ', suggestion IA à valider' : ''}`}
    >
      {e.kind === 'but' ? '●' : ''}
    </button>
  );
}
