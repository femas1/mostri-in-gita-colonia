import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Beer, MapPin, ExternalLink } from 'lucide-react';

const barsList = [
  {
    name: 'Red Fox Bar',
    area: 'Ehrenfeld',
    tag: '🎯 In programma (Sabato)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Red+Fox+Bar+Koln',
  },
  {
    name: 'L-Bar',
    area: 'Ehrenfeld',
    tag: 'Bar / Pub',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=L-Bar+Koln',
  },
  {
    name: 'Maria Eetcafé',
    area: 'Ehrenfeld',
    tag: 'Caffè / Bar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Maria+Eetcafe+Koln',
  },
  {
    name: 'Woody Saloon',
    area: 'Centro / Altstadt',
    tag: 'Saloon / Pub',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Woody+Saloon+Koln',
  },
  {
    name: 'EDP - Em Drügge Pitter',
    area: 'Centro / Altstadt',
    tag: 'Kneipe / Storico',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Em+Drugge+Pitter+Koln',
  },
  {
    name: 'Müllers Kneipe',
    area: 'Centro / Belgisches Viertel',
    tag: 'Kneipe',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mullers+Kneipe+Koln',
  },
  {
    name: 'Die Tankstelle',
    area: 'Belgisches Viertel / Kwartier Latäng',
    tag: 'Cult / Notturno',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tankstelle+Koln',
  },
  {
    name: 'Low Budget',
    area: 'Kwartier Latäng',
    tag: 'Informale / Economico',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Low+Budget+Bar+Koln',
  },
];

export default function BarColonia() {
  const [selectedArea, setSelectedArea] = useState('Tutti');

  const areas = ['Tutti', 'Ehrenfeld', 'Centro / Altstadt', 'Belgisches Viertel / Kwartier Latäng'];

  const filteredBars =
    selectedArea === 'Tutti'
      ? barsList
      : barsList.filter((b) =>
          selectedArea === 'Belgisches Viertel / Kwartier Latäng'
            ? b.area.includes('Belgisches') || b.area.includes('Kwartier')
            : b.area === selectedArea
        );

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/" className="btn-link">
          <ArrowLeft size={16} /> Torna alla home
        </Link>
      </div>

      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Beer size={26} /> Lista Bar &amp; Kneipen
        </h1>
        <p>Selezione rapida dei locali consigliati per le serate dei Mostri a Colonia.</p>
      </div>

      {/* Filtro rapido per zona */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {areas.map((area) => (
          <button
            key={area}
            onClick={() => setSelectedArea(area)}
            className={`day-tab ${selectedArea === area ? 'active' : ''}`}
            style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem', fontWeight: 700 }}
          >
            {area}
          </button>
        ))}
      </div>

      {/* Lista schematica */}
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        {filteredBars.map((bar) => (
          <div
            key={bar.name}
            className="card"
            style={{
              padding: '1rem 1.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '1.05rem', color: 'var(--primary)' }}>
                  {bar.name}
                </strong>
                <span className="badge badge-amber" style={{ fontSize: '0.75rem' }}>
                  {bar.tag}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.25rem',
                }}
              >
                <MapPin size={14} /> {bar.area}
              </div>
            </div>

            <a
              href={bar.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-link"
              style={{ fontWeight: 700, fontSize: '0.88rem' }}
            >
              Apri su Maps <ExternalLink size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}