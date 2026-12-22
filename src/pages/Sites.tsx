import { SITES } from '../data';

const STATUS = { ok: 'En ligne', degrade: 'Dégradée', 'hors-ligne': 'Hors ligne' } as const;

export default function Sites() {
  return (
    <div className="page">
      <h1 className="page-title">Sites et caméras</h1>
      <p className="lead">L'enregistrement se fait sur le serveur de chaque site. Une coupure d'Internet n'interrompt pas la captation ; les vidéos sont envoyées au retour de la connexion.</p>
      <div className="sites">
        {SITES.map((s) => (
          <section key={s.id} className={`site ${s.edge.online ? '' : 'is-off'}`} aria-labelledby={`site-${s.id}`}>
            <header className="site-head">
              <h2 id={`site-${s.id}`}>{s.name}</h2>
              <span className={`state ${s.edge.online ? 'st-ok' : 'st-off'}`}>{s.edge.online ? 'Serveur en ligne' : 'Serveur hors ligne'}</span>
            </header>
            <p className="site-city">{s.city} · dernière synchronisation {s.edge.lastSync}</p>
            <dl className="gauges">
              <Gauge label="GPU" value={s.edge.gpu} unit="%" warn={85} />
              <Gauge label="Disque" value={s.edge.disk} unit="%" warn={80} />
              <Gauge label="Onduleur" value={s.edge.ups} unit="%" warn={-30} />
              <div className="gauge">
                <dt>Débit montant</dt>
                <dd className={s.edge.uplinkMbps < 10 ? 'is-warn' : ''}>{s.edge.uplinkMbps.toLocaleString('fr-FR')} Mbit/s</dd>
              </div>
            </dl>
            <table className="cams">
              <thead>
                <tr><th scope="col">Caméra</th><th scope="col">Terrain</th><th scope="col">État</th><th scope="col">Débit</th><th scope="col">Images/s</th></tr>
              </thead>
              <tbody>
                {s.cameras.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.field}</td>
                    <td><span className={`state st-${c.status}`}>{STATUS[c.status]}</span></td>
                    <td>{c.bitrate ? `${c.bitrate.toLocaleString('fr-FR')} Mbit/s` : '—'}</td>
                    <td>{c.fps || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
    </div>
  );
}

function Gauge({ label, value, unit, warn }: { label: string; value: number; unit: string; warn: number }) {
  // warn négatif : alerte quand la valeur passe SOUS |warn|
  const alert = warn >= 0 ? value >= warn : value <= -warn;
  return (
    <div className="gauge">
      <dt>{label}</dt>
      <dd className={alert ? 'is-warn' : ''}>
        {value} {unit}
        <span className="gbar"><span style={{ width: `${value}%` }} /></span>
      </dd>
    </div>
  );
}
