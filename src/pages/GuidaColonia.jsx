import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, BookOpen, Lock, HelpCircle } from 'lucide-react';

const TOTAL_ARTICLES = 11;

// Chiave = numero dello slot (1..11). Così puoi posizionare l'articolo 11 esattamente allo slot 11!
const articlesBySlot = {
  1: {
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
  2: {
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
  3: {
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
  4: {
    id: 'satzvey',
    tabLabel: 'Burg Satzvey',
    emoji: '🏰',
    badge: 'Escursione Domenica • Ore 12:00',
    title: 'Burg Satzvey: il castello sull’acqua medievale',
    subtitle: 'Torri, fossati e mercatino natalizio d’Avvento a Mechernich-Satzvey',
    image: '/images/satzvey.jpg',
    paragraphs: [
      'Situato a Mechernich-Satzvey, a circa 45-50 minuti di treno da Colonia, Burg Satzvey è uno dei castelli sull’acqua (Wasserburg) meglio conservati di tutta la Renania, con le sue origini che risalgono al XII secolo.',
      'Circondato da un fossato alimentato dal torrente Veybach, conserva ancora oggi mura di cinta, porte fortificate, torri e cortili interni praticamente intatti.',
      'Nel periodo dell’Avvento ospita la celebre Burgweihnacht: artigiani, musica dal vivo, fiaccole e bancarelle nei cortili del castello creano un’atmosfera medievale molto diversa dai classici mercatini del centro di Colonia.',
    ],
  },
  11: {
    id: 'numero-11',
    tabLabel: 'Il numero 11',
    emoji: '🎭',
    badge: 'Curiosità & Tradizione • Kölsche Elf',
    title: 'Perché l’11 è il numero sacro di Colonia?',
    subtitle: 'Il numero dei matti, l’eguaglianza tra cittadini e l’11 novembre alle 11:11',
    image: '',
    paragraphs: [
      'A Colonia l’11 ("Elf") non è un numero qualunque: è il simbolo della città e del suo celebre Carnevale (Kölner Karneval). Non a caso la "quinta stagione" si inaugura ufficialmente ogni anno l’11 novembre (11/11) alle 11:11 in punto.',
      'La sua origine risale alla Rivoluzione Francese e all’occupazione di Colonia nel 1794: il motto "Egalité" (Uguaglianza) veniva letto dai cittadini come "E-G-A-L" — che in tedesco significa "non importa, siamo tutti uguali" — e 11 (due "1" uno accanto all’altro) simboleggia proprio due persone uguali fianco a fianco.',
      'Inoltre, nella tradizione medievale l’11 era considerato il "numero dei folli" (Narrenzahl): supera il 10 (i Comandamenti e le dita delle mani) ma non arriva al 12 (gli Apostoli e la perfezione). Per questo a Colonia il consiglio che organizza il Carnevale è composto da 11 membri ("Elferrat") e persino lo stemma cittadino porta 11 fiamme nere.',
    ],
  },
};

const allSlots = Array.from({ length: TOTAL_ARTICLES }, (_, idx) => {
  const slotNum = idx + 1;
  if (articlesBySlot[slotNum]) {
    return { ...articlesBySlot[slotNum], number: slotNum, comingSoon: false };
  }
  return {
    id: `articolo-${slotNum}`,
    number: slotNum,
    tabLabel: 'In arrivo',
    comingSoon: true,
  };
});

export default function GuidaColonia() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showElevenTip, setShowElevenTip] = useState(false);

  const unlockedCount = Object.keys(articlesBySlot).length;

  const foundIdx = allSlots.findIndex(
    (item) => !item.comingSoon && item.id === searchParams.get('tappa')
  );
  const activeIdx = foundIdx !== -1 ? foundIdx : 0;

  const selectTopic = (idx) => {
    const target = allSlots[idx];
    if (!target || target.comingSoon) return;
    setSearchParams({ tappa: target.id });
    setShowElevenTip(false);
  };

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
            {unlockedCount} / {TOTAL_ARTICLES} articoli sbloccati
          </span>
        </div>

        {/* Sottotitolo con Tooltip interattivo su "11" */}
        <p style={{ marginTop: '0.45rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.35rem' }}>
          <span>Scopri</span>

          <span
            style={{ position: 'relative', display: 'inline-block' }}
            onMouseEnter={() => setShowElevenTip(true)}
            onMouseLeave={() => setShowElevenTip(false)}
          >
            <button
              type="button"
              onClick={() => setShowElevenTip((prev) => !prev)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem',
                fontWeight: 800,
                color: 'var(--primary)',
                backgroundColor: '#fef3c7',
                border: '1px dashed #f59e0b',
                borderRadius: '6px',
                padding: '0.05rem 0.45rem',
                cursor: 'pointer',
              }}
              aria-expanded={showElevenTip}
            >
              11 <HelpCircle size={13} />
            </button>

            {showElevenTip && (
              <span
                role="tooltip"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 6px)',
                  left: 0,
                  zIndex: 30,
                  width: '230px',
                  backgroundColor: '#0f172a',
                  color: '#f8fafc',
                  padding: '0.65rem 0.8rem',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  lineHeight: 1.4,
                  boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                  border: '1px solid #334155',
                }}
              >
                <strong style={{ display: 'block', color: '#fbbf24', marginBottom: '0.25rem' }}>
                  Ma perché proprio 11?
                </strong>
                È il numero simbolo del Carnevale e della storia di Colonia.{' '}
                <button
                  type="button"
                  onClick={() => selectTopic(10)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: '#34d399',
                    fontWeight: 800,
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                  }}
                >
                  Leggi l’articolo #11 →
                </button>
              </span>
            )}
          </span>

          <span>fatti sulla città.</span>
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