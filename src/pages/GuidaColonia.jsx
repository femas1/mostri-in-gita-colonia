import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, BookOpen, Lock } from 'lucide-react';

const TOTAL_ARTICLES = 11;

const guideTopics = [
  {
    id: 'birreria',
    tabLabel: 'Regole Birreria',
    emoji: '🍺',
    badge: 'Colonia • Hausordnung im Brauhaus',
    title: 'Regolamento della Birreria',
    subtitle:
      'Cosa dà per scontato il "Köbes" (il cameriere tradizionale di Colonia) e perché la "Stange" (il tipico bicchiere cilindrico) contiene solo 0,2 litri',
    image: '/images/brauhaus-koelsch.png',
    paragraphs: [
      'I. LA STANGE CONTIENE 0,2 LITRI: La Kölsch ha poco corpo, poco zucchero residuo e poca anidride carbonica. Se resta ferma troppo a lungo, diventa calda e sgasata. Con un bicchiere piccolo si risolve il problema',
      'II. IL KÖBES RABBOCCA SENZA CHE GLI VENGA CHIESTO: Passa tra i tavoli portando le Stange nel Kranz (il tipico vassoio circolare con manico) e sostituisce ogni bicchiere vuoto con uno pieno, senza chiedere.',
      'III. IL SOTTOBICCHIERE SOPRA IL BICCHIERE SIGNIFICA "BASTA": Quando non ne vuoi più, appoggia il sottobicchiere sopra il bicchiere. Altrimenti te ne arriverà subito un’altra.',
      'IV. IL CONTO SI FA SUL SOTTOBICCHIERE: Ogni Kölsch bevuta equivale a un segno a matita sul tuo sottobicchiere; si salda tutto alla fine.',
      'V. SI BEVE FRESCA: Viene servita tra gli 8 e i 10 gradi',
      'Kölsch è un termine protetto: secondo la Convenzione della Kölsch del marzo 1986, firmata da 24 birrifici, è una birra chiara, limpida, luppolata e ad alta fermentazione prodotta nell’area di Colonia. Dal 1997 è un marchio tutelato in tutta l’UE (IGP). Viene fermentata ad alta temperatura ma poi fatta maturare a freddo come una Pils: da qui nasce la sua leggera nota fruttata unita a un finale pulito e secco.',
    ],
  },
  {
    id: 'duomo',
    tabLabel: 'Duomo',
    emoji: '⛪',
    badge: 'Tappa Sabato • Ore 10:00',
    title: 'Il Duomo di Colonia (Kölner Dom)',
    subtitle: '157 metri di gotico, l’Arca dei Re Magi e 533 gradini panoramici',
    image: '/images/koelner-dom.jpg',
    paragraphs: [
      'Simbolo assoluto della città e Patrimonio UNESCO, il Duomo di Colonia colpisce subito per le sue due torri gemelle alte 157 metri (la torre nord supera la sud di esattamente 4 cm). La costruzione iniziò nel 1248 per custodire le reliquie dei Re Magi e si concluse solo 632 anni dopo, nel 1880.',
      'All’interno meritano una sosta lo Scrigno dorato dei Re Magi dietro l’altare maggiore, le vetrate medievali e la celebre vetrata contemporanea composta da oltre 11.000 quadrati colorati firmata da Gerhard Richter.',
      'Per chi vuole salire in cima: la scala a chiocciola della torre sud conta 533 gradini stretti e porta a circa 100 metri d’altezza con vista completa sul Reno e sui mercatini sottostanti.',
    ],
  },
  {
    id: 'veedel',
    tabLabel: 'I Quartieri (Veedel)',
    emoji: '🏘️',
    badge: 'Vita Locale & Quartieri',
    title: 'Oltre il centro: cosa sono i "Veedel" di Colonia',
    subtitle: 'Una città policentrica fatta di quartieri-villaggio con un’identità fortissima',
    image: '/images/veedel.webp',
    paragraphs: [
      'Se arrivi dall’Italia, dimentica la classica divisione tra "centro storico" e "periferia". Colonia, ricostruita quasi da zero dopo la guerra, ha sì una zona centrale attorno al Duomo e alle piazze sul Reno, ma nella vita reale è una città policentrica.',
      'I residenti non "vanno in centro": vivono i Veedel, quartieri-villaggio con un’identità fortissima e una propria piazza dove si concentra la vita sociale.',
      '• Belgisches Viertel: elegante e creativo, pieno di boutique indipendenti, caffè e bar attorno a Brüsseler Platz.',
      '• Ehrenfeld: l’ex quartiere operaio, oggi cuore alternativo, multiculturale e pieno di street art e locali (dove andremo sabato sera al Red Fox Bar).',
      '• Südstadt: rilassato, autentico e molto amato dalle famiglie e dai locali per le sue osterie e birrerie.',
      '• Kalk: sulla riva destra del Reno, popolare, verace e in piena trasformazione, perfetto per vedere l’anima più genuina e lavoratrice della città (proprio dove abbiamo la casa e il birrificio Sünner!).',
    ],
  },
  {
    id: 'drachenburg',
    tabLabel: 'Drachenburg',
    emoji: '🏰',
    badge: 'Escursione Domenica • Ore 12:00',
    title: 'Castello di Drachenburg (Königswinter)',
    subtitle: 'Un castello da fiaba ottocentesco affacciato sulla valle del Reno',
    image: '/images/drachenburg.jpg',
    paragraphs: [
      'Arroccato sulla collina del Drachenfels ("Roccia del Drago", dove secondo la leggenda dei Nibelunghi Sigfrido sconfisse il drago), Schloss Drachenburg non è una fortezza medievale ma una spettacolare residenza privata costruita a tempo di record tra il 1882 e il 1884 dal banchiere Stephan von Sarter.',
      'Mescola stile neogotico, affreschi epici, vetrate istoriate e terrazze panoramiche sul fiume Reno. Per raggiungerlo dalla stazione di Königswinter si può scegliere tra una camminata di circa 35 minuti nel bosco oppure la Drachenfelsbahn, la più antica ferrovia a cremagliera ancora in funzione in Germania (inaugurata nel 1883).',
    ],
  },
];

// Genera automaticamente gli 11 slot (i primi sono gli articoli pronti, gli altri sono segnaposto "In arrivo")
const allSlots = Array.from({ length: TOTAL_ARTICLES }, (_, idx) => {
  if (guideTopics[idx]) {
    return { ...guideTopics[idx], number: idx + 1, comingSoon: false };
  }
  return {
    id: `articolo-${idx + 1}`,
    number: idx + 1,
    tabLabel: 'In arrivo',
    comingSoon: true,
  };
});

export default function GuidaColonia() {
  const [searchParams, setSearchParams] = useSearchParams();

  const foundIdx = allSlots.findIndex(
    (item) => !item.comingSoon && item.id === searchParams.get('tappa')
  );
  const activeIdx = foundIdx !== -1 ? foundIdx : 0;

  const selectTopic = (idx) => {
    const target = allSlots[idx];
    if (!target || target.comingSoon) return;
    setSearchParams({ tappa: target.id });
  };

  // Naviga solo tra gli articoli già pubblicati saltando gli slot "In arrivo"
  const goAdjacent = (direction) => {
    const publishedIndices = allSlots
      .map((item, idx) => (!item.comingSoon ? idx : -1))
      .filter((idx) => idx !== -1);

    const pos = publishedIndices.indexOf(activeIdx);
    const nextPos = (pos + direction + publishedIndices.length) % publishedIndices.length;
    selectTopic(publishedIndices[nextPos]);
  };

  const current = allSlots[activeIdx];

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/" className="btn-link">
          <ArrowLeft size={16} /> Torna alla home
        </Link>
      </div>

      <div className="page-header">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
            <BookOpen size={26} /> Mini-Guida di Colonia
          </h1>
          <span className="badge badge-amber" style={{ fontWeight: 800 }}>
            {guideTopics.length} / {TOTAL_ARTICLES} articoli sbloccati
          </span>
        </div>
        <p style={{ marginTop: '0.35rem' }}>
          11 tappe culturali da scoprire prima di partire (11 è il numero magico di Colonia!).
        </p>
      </div>

      {/* Griglia numerata 01 - 11 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
          gap: '0.5rem',
          marginBottom: '1.25rem',
        }}
      >
        {allSlots.map((slot, idx) => {
          const isActive = idx === activeIdx;
          const numStr = String(slot.number).padStart(2, '0');

          return (
            <button
              key={slot.id}
              onClick={() => selectTopic(idx)}
              disabled={slot.comingSoon}
              className={`day-tab ${isActive ? 'active' : ''}`}
              style={{
                padding: '0.55rem 0.8rem',
                fontSize: '0.84rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                textAlign: 'left',
                opacity: slot.comingSoon ? 0.5 : 1,
                cursor: slot.comingSoon ? 'not-allowed' : 'pointer',
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  padding: '0.1rem 0.35rem',
                  borderRadius: '6px',
                  backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'rgba(148,163,184,0.18)',
                }}
              >
                {numStr}
              </span>

              {slot.comingSoon ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Lock size={12} /> In arrivo
                </span>
              ) : (
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {slot.emoji} {slot.tabLabel}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Card principale con eventuale foto + testo */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: current.image ? 'repeat(auto-fit, minmax(280px, 1fr))' : '1fr',
            gap: '1.5rem',
            alignItems: 'start',
          }}
        >
          {current.image && (
            <div
              style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '0.75rem',
                textAlign: 'center',
              }}
            >
              <img
                src={current.image}
                alt={current.title}
                style={{
                  width: '100%',
                  maxHeight: '460px',
                  objectFit: 'contain',
                  borderRadius: '8px',
                }}
              />
            </div>
          )}

          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.6rem',
              }}
            >
              <span className="badge badge-amber">{current.badge}</span>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Articolo {String(current.number).padStart(2, '0')} / {TOTAL_ARTICLES}
              </span>
            </div>

            <h2 style={{ fontSize: '1.45rem', color: 'var(--primary)', marginBottom: '0.25rem' }}>
              {current.title}
            </h2>
            <p style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.1rem' }}>
              {current.subtitle}
            </p>

            <div style={{ display: 'grid', gap: '0.85rem', lineHeight: 1.65, fontSize: '0.96rem' }}>
              {current.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: 0 }}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Barra navigazione Avanti / Indietro */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '1.75rem',
            paddingTop: '1rem',
            borderTop: '1px solid #e2e8f0',
          }}
        >
          <button
            className="select"
            style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700 }}
            onClick={() => goAdjacent(-1)}
          >
            <ChevronLeft size={16} /> Precedente
          </button>

          <button
            className="select"
            style={{
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontWeight: 700,
              backgroundColor: 'var(--primary)',
              color: '#fff',
              borderColor: 'var(--primary)',
            }}
            onClick={() => goAdjacent(1)}
          >
            Prossima <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}