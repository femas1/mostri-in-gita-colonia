import { useState, useRef, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  HelpCircle,
  Volume2,
  Square,
} from "lucide-react";

const TOTAL_ARTICLES = 11;

const articlesBySlot = {
  1: {
    id: "duomo",
    tabLabel: "Duomo",
    emoji: "⛪",
    badge: "Tappa Sabato • Ore 10:00",
    title: "Il Duomo di Colonia (Kölner Dom)",
    subtitle:
      "157 metri di gotico, l’Arca dei Re Magi e 533 gradini panoramici",
    image: "/images/koelner-dom.jpg",
    paragraphs: [
      "Simbolo assoluto della città e Patrimonio UNESCO, il Duomo di Colonia colpisce subito per le sue due torri gemelle alte 157 metri (la torre nord supera la sud di esattamente 4 cm). La costruzione iniziò nel 1248 per custodire le reliquie dei Re Magi e si concluse solo 632 anni dopo, nel 1880.",
      "All’interno meritano una sosta lo Scrigno dorato dei Re Magi dietro l’altare maggiore, le vetrate medievali e la celebre vetrata contemporanea composta da oltre 11.000 quadrati colorati firmata da Gerhard Richter.",
      "Per chi vuole salire in cima: la scala a chiocciola della torre sud conta 533 gradini stretti e porta a circa 100 metri d’altezza con vista completa sul Reno e sui mercatini sottostanti.",
    ],
  },
  2: {
    id: "birreria",
    tabLabel: "Regole del Brauhaus",
    emoji: "🍺",
    badge: "Cultura locale",
    title: "Regolamento del Brauhaus (Birreria)",
    subtitle:
      'Cosa dà per scontato il "Köbes" (il cameriere tradizionale di Colonia) e perché la "Stange" (il tipico bicchiere cilindrico) contiene solo 0,2 litri',
    image: "/images/brauhaus-koelsch.png",
    paragraphs: [
      "I. LA STANGE CONTIENE 0,2 LITRI: La Kölsch ha poco corpo, poco zucchero residuo e poca anidride carbonica. Se resta ferma troppo a lungo, diventa calda e sgasata. Con un bicchiere piccolo si risolve il problema",
      'II. IL KÖBES RABBOCCA SENZA CHE GLI VENGA CHIESTO: Passa tra i tavoli portando birre fresche nel cosiddetto "Kranz" (il tipico vassoio circolare con manico) e sostituisce ogni bicchiere vuoto con uno pieno, senza chiedere.',
      'III. IL SOTTOBICCHIERE SOPRA IL BICCHIERE SIGNIFICA "BASTA": Quando non ne vuoi più, appoggia il sottobicchiere sopra il bicchiere. Altrimenti te ne arriverà subito un’altra.',
      "IV. IL CONTO SI FA SUL SOTTOBICCHIERE: Ogni Kölsch bevuta equivale a un segno a matita sul tuo sottobicchiere; si salda tutto alla fine.",
      "V. LA KÖLSCH SI BEVE FRESCA: Viene servita tra gli 8 e i 10 gradi",
      '"Kölsch" è un termine protetto: secondo la Convenzione della Kölsch del marzo 1986, firmata da 24 birrifici, è una birra chiara, limpida, luppolata e ad alta fermentazione prodotta nell’area di Colonia. Dal 1997 è un marchio tutelato in tutta l’UE (IGP). Viene fermentata ad alta temperatura ma poi fatta maturare a freddo come una Pils: da qui nasce la sua leggera nota fruttata unita a un finale pulito e secco.',
    ],
  },
  3: {
    id: "veedel",
    tabLabel: "I Quartieri (Veedel)",
    emoji: "🏘️",
    badge: "Vita locale e quartieri",
    title: 'Oltre il centro: cosa sono i "Veedel" di Colonia',
    subtitle:
      "Una città policentrica fatta di quartieri-villaggio con un’identità fortissima",
    image: "/images/veedel.webp",
    paragraphs: [
      'Dimentica la classica divisione tra "centro storico" e "periferia". Colonia, ricostruita quasi da zero dopo la guerra, ha sì una zona centrale attorno al Duomo ("Altstadt" - letteralmente "città vecchia") e sul Reno, ma in realtà è una città policentrica.',
      'I residenti non "vanno in centro": vivono nei quartieri ("Veedel"), i quali hanno una propria identità fortissima e un proprio e vero centro dove si concentra la vita sociale. Fra i più importanti ci sono:',
      ' - Belgisches Viertel (Il "Quartiere belga"): elegante e creativo, pieno di boutique indipendenti, caffè e locali di Brüsseler Platz.',
      "- Ehrenfeld: l’ex quartiere operaio, oggi quartiere alternativo, multiculturale caratterizzato dalla sua street art e animata vita notturna.",
      "- Südstadt: situato a sud (zona più benestante della città) è un quartiere elegante, autentico e molto amato dalle famiglie e dai Kölner (abitanti di Colonia) per le sue birrerie, i suoi parchi e la vicinanza al Reno.",
      "- Deutz: direttamente affacciato sulla riva destra di fronte al Duomo (collegato dall’Hohenzollernbrücke), ospita il KölnTriangle con la sua terrazza panoramica, la Lanxess Arena e la celebre passeggiata sul Rheinboulevard.",
      "- Kalk: sulla riva destra del Reno, popolare, verace e in piena trasformazione, perfetto per vedere l’anima più genuina e lavoratrice della città. Ha una forte impronta turca e... siciliana!",
      '- Mülheim: a nord della riva destra, ex cuore industriale oggi vivace polo creativo e multiculturale, celebre per la Keupstraße ("Little Istanbul") e gli spazi culturali lungo il fiume.',
    ],
  },
  4: {
    id: "il-reno",
    tabLabel: "Il Reno e le due rive",
    emoji: "🌊",
    badge: "Geografia e identità • Riva sinistra vs Schäl Sick",
    title: "Il Reno: la spina dorsale di Colonia (e le due rive rivali)",
    subtitle: 'Dal cuore romano sulla riva sinistra alla "Schäl Sick"',
    image: "/images/rhein.jpg",
    paragraphs: [
      "Il Reno non è soltanto il grande fiume navigabile che attraversa Colonia da sud a nord: è il motivo stesso per cui esiste la città, fondata dai Romani nel 50 d.C. proprio come avamposto sul confine renano (Colonia Claudia Ara Agrippinensium).",
      'Per gli abitanti la città si divide nettamente in due mondi: la riva sinistra, dove sorgono il Duomo, il centro storico e gran parte dei quartieri più noti, e la riva destra (Rechtsrheinisch, con Deutz e Kalk), chiamata scherzosamente dai locali, in dialetto "Kölsch", "Schäl Sick" ("il lato sbagliato/strabico") per via di antiche rivalità storiche e commerciali.',
      'A cucire insieme le due sponde ci sono otto ponti, primo fra tutti il celebre Hohenzollernbrücke con le sue tre arcate nel tipico verde di Colonia ("Kölner Grün"): attraversarlo a piedi verso Deutz regala la vista cartolina più famosa sul Duomo e sul lungofiume, passando lungo una passerella diventata celebre anche per le migliaia di lucchetti attaccati alle recinzioni.',
    ],
  },
  5: {
    id: "pappagalli-verdi",
    tabLabel: "Pappagalli Verdi",
    emoji: "🦜",
    badge: "Natura • Halsbandsittiche",
    title: "I 3.000 pappagallini verdi di Colonia",
    subtitle:
      "",
    image: "/images/halsbandsittich.jpg",
    audioUrl: "/audio/parakeet.mp3",
    audioLabel: "Ascolta il verso del parrocchetto dal collare",
    paragraphs: [
      "Camminando nei parchi di Colonia (soprattutto lungo il Reno, al Volksgarten o allo Stadtgarten) sentirai spesso un cinguettio acuto e metallico e vedere sfrecciare stormi verde brillante tra i rami spogli d’inverno: sono principalmente i parrocchetti dal collare (Psittacula krameri), oggi stimati in circa 3.000 esemplari in città.",
      "Una piccola chicca per gli appassionati di birdwatching: tra loro vive anche una colonia più piccola di parrocchetti alessandrini (Psittacula eupatria), molto simili ma leggermente più grandi, con una macchia rosso scuro sulle spalle e un richiamo un po’ più profondo e rauco.",
      "Originari dell’Asia meridionale e dell’Africa centrale, i primi esemplari furono liberati o fuggirono da voliere private alla fine degli anni ’60. Grazie al microclima più mite della valle del Reno e all’abbondanza di cibo nei parchi cittadini, si sono adattati perfettamente anche al freddo tedesco.",
      "Premi il pulsante qui sotto per riconoscere subito il richiamo del parrocchetto dal collare.",
    ],
  },
  6: {
    id: "acqua-di-colonia",
    tabLabel: "4711 vs Farina",
    emoji: "🧴",
    badge: "Storia • Acqua di Colonia",
    title: "Acqua di Colonia: Farina contro 4711",
    subtitle:
      "L’inventore italiano del 1709 e la rivalità storica con 4711",
    image: "/images/4711.png",
    paragraphs: [
      'Nel 1709 il profumiere italiano Giovanni Maria Farina (originario di Santa Maria Maggiore, in Val Vigezzo) fondò a Colonia la fabbrica di profumi più antica al mondo ancora in attività. Già nel 1708 scriveva così al fratello Giovanni Battista: «Ho trovato un profumo che mi ricorda un mattino di primavera italiano, i narcisi di montagna e i fiori d’arancio subito dopo la pioggia. Mi rinfresca, rafforza i miei sensi e la mia fantasia». Chiamò quella fragranza "Acqua di Colonia" in onore della sua città adottiva.',
      'Il segreto di quella freschezza agrumata è il Bergamotto di Calabria, un agrume unico al mondo che cresce quasi esclusivamente lungo la fascia costiera reggina e sulla Locride (90% della produzione mondiale): ancora oggi Johann Maria Farina (ottava generazione) visita regolarmente Reggio Calabria.',
      'Il successo fu immediato nelle corti europee - da Napoleone a Goethe, fino alla regina Vittoria - rendendo celebre il nome "Acqua di Colonia" in tutto il mondo.',
      "A fine Settecento entrò in scena la celebre rivale 4711 (che prende il nome dal numero civico assegnato dalle truppe francesi durante la loro occupazione alla casa in Glockengasse nel 1794): dopo decenni di battaglie legali sull’uso del nome Farina, 4711 divenne un’icona popolare mondiale, mentre la Casa Farina (vicino al Rathaus) resta l’originale storica.",
    ],
  },
  7: {
    id: "doener-cultura-turca",
    tabLabel: "Döner e cultura turca",
    emoji: "🥙",
    badge: "Cultura locale",
    title: "Il Döner è nato in Germania",
    subtitle:
      "Dall’invenzione per i lavoratori pendolari alla vibrante comunità turca di Keupstraße",
    image: "/images/döner.jpg",
    paragraphs: [
      "Anche se la carne allo spiedo verticale ha radici nella tradizione ottomana, il Döner Kebab servito dentro il pane triangolare con insalata e salse è un’invenzione tutta tedesca, nata a Berlino nei primi anni ’70 per offrire un pasto caldo e veloce da mangiare camminando ai lavoratori.",
      "Come in quasi tutta la Germania, anche a Colonia la comunità turca ha plasmato profondamente l’identità della città sin dagli anni ’60 (con l’arrivo dei cosiddetti Gastarbeiter, i lavoratori ospiti).",
      'Il cuore pulsante di questa cultura è Keupstraße nel quartiere di Mülheim (poco a nord di Kalk), soprannominata "Little Istanbul": una strada vivacissima piena di forni tradizionali, pasticcerie con baklava, sale da tè e alcuni dei migliori kebab e piatti alla brace di tutta la Renania.',
    ],
  },
  8: {
    id: "heinzelmaennchen",
    tabLabel: "Gli Heinzelmännchen",
    emoji: "🧙‍♂️",
    badge: "Cultura locale",
    title: "Chi sono gli Heinzelmännchen di Colonia?",
    subtitle:
      "I folletti notturni che lavoravano al posto degli artigiani (e perché sparirono per sempre)",
    image: "/images/Heinzelmaennchenbrunnen.webp",
    paragraphs: [
      "Secondo la leggenda più amata di Colonia, per secoli gli artigiani della città vissero una pacchia assoluta grazie agli Heinzelmännchen: piccoli folletti operosi che di notte uscivano dai loro nascondigli per finire il pane dei fornai, cucire i vestiti dei sarti, scolpire il legno dei falegnami e persino spillare il vino nelle cantine, mentre gli abitanti dormivano tranquilli.",
      "L’unica regola era non provare mai a guardarli mentre lavoravano. Tutto finì per colpa della moglie curiosa di un sarto: una notte sparse dei piselli secchi sulle scale della bottega per farli scivolare e illuminò la stanza con una lanterna. I folletti ruzzolarono giù, si spaventarono e fuggirono dalla città per non tornare mai più - costringendo finalmente i cittadini di Colonia a rimboccarsi le maniche.",
      'La storia divenne famosissima grazie alla ballata scritta nel 1836 dal poeta August Kopisch (che pare non avesse mai nemmeno visitato Colonia). Oggi li trovi ovunque: sulla fontana dell’Heinzelmännchenbrunnen vicino al Duomo e come tema ufficiale del grande mercatino di Natale tra Alter Markt e Heumarkt ("Heinzels Wintermärchen").',
    ],
  },
  9: {
    id: "mercatini-natale",
    tabLabel: "Mercatini di Natale",
    emoji: "🎄",
    badge: "Avvento • Weihnachtsmarkt",
    title: "Guida ai Mercatini di Natale (e alle tazze da collezione)",
    subtitle:
      "Ogni piazza ha un tema diverso - e una tazza di Glühwein tutta sua",
    image: "/images/weihnachtsmaerkte.jpg",
    paragraphs: [
      "A differenza di molte città con un unico mercatino centrale, Colonia ospita diversi mercatini tematici a pochi minuti a piedi l’uno dall’altro:",
      "• Il mercatino dei folletti ('Heinzelmännchen' - Heumarkt e Alter Markt): il più suggestivo, dedicato ai folletti leggendari della città, con pista di pattinaggio, vicoli di artigiani e decorazioni nei minimi dettagli.",
      "• Mercato degli angeli ('Markt der Engel' - Neumarkt): elegante e luminoso, con centinaia di stelle sospese tra gli alberi e figuranti vestiti da angeli.",
      "• Mercatini al Duomo ('Weihnachtsmarkt am Kölner Dom' - Roncalliplatz): situato ai piedi del Duomo, attorno a un enorme albero di Natale e al palco con musica dal vivo.",
      "• Heavenue (Friesenplatz): Colonia è considerata la capitale queer della Germania e questo è il suo celebre mercatino LGBTQ+. Pop, coloratissimo, con installazioni scenografiche, cocktail natalizi e spettacoli dal vivo.",
      "Regola del Pfand (cauzione): quando ordini un Glühwein (vin brulé), paghi circa 3–4 € di cauzione per la tazza in ceramica decorata. Ogni mercatino ha la sua tazza con l’anno stampato: puoi restituirla allo stand per riprendere i soldi oppure tenerla come souvenir!",
    ],
  },
  10: {
    id: "satzvey",
    tabLabel: "Burg Satzvey",
    emoji: "🏰",
    badge: "Escursioni",
    title: "Burg Satzvey: il castello sull’acqua medievale",
    subtitle:
      "Torri, fossati e mercatino natalizio d’Avvento a Mechernich-Satzvey",
    image: "/images/satzvey.jpg",
    paragraphs: [
      "Situato a Mechernich-Satzvey, a circa 45-50 minuti di treno da Colonia, Burg Satzvey è uno dei castelli sull’acqua (Wasserburg) meglio conservati di tutta la Renania, con le sue origini che risalgono al XII secolo.",
      "Circondato da un fossato alimentato dal torrente Veybach, conserva ancora oggi mura di cinta, porte fortificate, torri e cortili interni praticamente intatti.",
      "Nel periodo dell’Avvento ospita la celebre Burgweihnacht: artigiani, musica dal vivo, fiaccole e bancarelle nei cortili del castello creano un’atmosfera medievale molto diversa dai classici mercatini del centro di Colonia.",
    ],
  },
  11: {
    id: "numero-11",
    tabLabel: "Il numero 11",
    emoji: "🎭",
    badge: "Curiosità e Tradizione",
    title: "Perché l’11 è il numero sacro di Colonia?",
    subtitle:
      "Il numero dei matti, l’eguaglianza tra cittadini e l’11 novembre alle 11:11",
    image: "/images/flagge-koeln.svg",
    paragraphs: [
      'A Colonia il numero 11 ("Elf") non è un numero qualunque: è uno dei simboli della città e del suo celebre Carnevale ("Kölner Karneval"). Non a caso la "quinta stagione" (la stagione carnevalesca che va da novembre a febbraio) si inaugura ufficialmente ogni anno l’11 novembre (11/11) alle 11:11 in punto.',
      'La sua origine risale alla Rivoluzione Francese e all’occupazione di Colonia nel 1794: il motto "Egalité" (Uguaglianza) veniva letto dai cittadini come "E-G-A-L" - che in tedesco significa "non importa, siamo tutti uguali" - e 11 (due "1" uno accanto all’altro) simboleggia proprio due persone uguali fianco a fianco.',
      'Inoltre, nella tradizione medievale l’11 era considerato il "numero dei folli" ("Narrenzahl"): supera il 10 (i Comandamenti e le dita delle mani) ma non arriva al 12 (gli Apostoli e la perfezione). Per questo a Colonia il consiglio che organizza il Carnevale è composto da 11 membri ("Elferrat") e persino lo stemma cittadino porta 11 fiamme nere.',
    ],
  },
};

const allSlots = Array.from({ length: TOTAL_ARTICLES }, (_, idx) => {
  const slotNum = idx + 1;
  return { ...articlesBySlot[slotNum], number: slotNum };
});

export default function GuidaColonia() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showElevenTip, setShowElevenTip] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const topRef = useRef(null);

  const foundIdx = allSlots.findIndex(
    (item) => item.id === searchParams.get("tappa"),
  );
  const activeIdx = foundIdx !== -1 ? foundIdx : 0;

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlayingAudio(false);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const selectTopic = (idx) => {
    const target = allSlots[idx];
    if (!target) return;
    stopAudio();
    setAudioError(false);
    setSearchParams({ tappa: target.id });
    setShowElevenTip(false);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const goAdjacent = (direction) => {
    const nextIdx = (activeIdx + direction + allSlots.length) % allSlots.length;
    selectTopic(nextIdx);
  };

  const toggleAudio = (url) => {
    if (isPlayingAudio) {
      stopAudio();
      return;
    }

    setAudioError(false);
    if (
      !audioRef.current ||
      audioRef.current.src !== new URL(url, window.location.origin).href
    ) {
      audioRef.current = new Audio(url);
      audioRef.current.onended = () => setIsPlayingAudio(false);
      audioRef.current.onerror = () => {
        setIsPlayingAudio(false);
        setAudioError(true);
      };
    }

    audioRef.current
      .play()
      .then(() => setIsPlayingAudio(true))
      .catch(() => {
        setIsPlayingAudio(false);
        setAudioError(true);
      });
  };

  const current = allSlots[activeIdx];

  return (
    <div ref={topRef} style={{ paddingBottom: "4.5rem" }}>
      <style>{`
        .guida-mobile-picker {
          display: block;
          margin-bottom: 1rem;
        }
        .guida-desktop-tabs {
          display: none;
        }
        @media (min-width: 768px) {
          .guida-mobile-picker {
            display: none;
          }
          .guida-desktop-tabs {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
            gap: 0.5rem;
            margin-bottom: 1.25rem;
          }
        }
      `}</style>

      <div style={{ marginBottom: "1rem" }}>
        <Link to="/" className="btn-link">
          <ArrowLeft size={16} /> Torna alla home
        </Link>
      </div>

      <div className="page-header">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <h1
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              margin: 0,
            }}
          >
            <BookOpen size={26} /> Mini-Guida di Colonia
          </h1>
          <span className="badge badge-amber" style={{ fontWeight: 800 }}>
            {TOTAL_ARTICLES} / {TOTAL_ARTICLES} articoli completi
          </span>
        </div>

        {/* Sottotitolo con Tooltip interattivo su "11" */}
        <p
          style={{
            marginTop: "0.45rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.35rem",
          }}
        >
          <span>Scopri le</span>

          <span
            style={{ position: "relative", display: "inline-block" }}
            onMouseEnter={() => setShowElevenTip(true)}
            onMouseLeave={() => setShowElevenTip(false)}
          >
            <button
              type="button"
              onClick={() => setShowElevenTip((prev) => !prev)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.2rem",
                fontWeight: 800,
                color: "var(--primary)",
                backgroundColor: "#fef3c7",
                border: "1px dashed #f59e0b",
                borderRadius: "6px",
                padding: "0.05rem 0.45rem",
                cursor: "pointer",
              }}
              aria-expanded={showElevenTip}
            >
              11 <HelpCircle size={13} />
            </button>

            {showElevenTip && (
              <span
                role="tooltip"
                style={{
                  position: "absolute",
                  top: "calc(100% + 6px)",
                  left: 0,
                  zIndex: 30,
                  width: "230px",
                  backgroundColor: "#0f172a",
                  color: "#f8fafc",
                  padding: "0.65rem 0.8rem",
                  borderRadius: "10px",
                  fontSize: "0.8rem",
                  lineHeight: 1.4,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  border: "1px solid #334155",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    color: "#fbbf24",
                    marginBottom: "0.25rem",
                  }}
                >
                  Ma perché proprio 11?
                </strong>
                È il numero simbolo del Carnevale e della storia di Colonia.{" "}
                <button
                  type="button"
                  onClick={() => selectTopic(10)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "#34d399",
                    fontWeight: 800,
                    textDecoration: "underline",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                  }}
                >
                  Leggi l’articolo #11 →
                </button>
              </span>
            )}
          </span>

          <span>tappe culturali della città prima di partire.</span>
        </p>
      </div>

      {/* Selettore compatto su Mobile (< 768px) */}
      <div className="guida-mobile-picker">
        <label
          htmlFor="guida-topic-select"
          style={{
            display: "block",
            fontSize: "0.78rem",
            fontWeight: 700,
            color: "var(--text-muted)",
            marginBottom: "0.35rem",
          }}
        >
          Vai all’articolo:
        </label>
        <select
          id="guida-topic-select"
          className="select"
          value={activeIdx}
          onChange={(e) => selectTopic(Number(e.target.value))}
          style={{
            width: "100%",
            padding: "0.65rem 0.85rem",
            fontSize: "0.92rem",
            fontWeight: 700,
            borderRadius: "10px",
          }}
        >
          {allSlots.map((slot, idx) => (
            <option key={slot.id} value={idx}>
              {String(slot.number).padStart(2, "0")}. {slot.emoji}{" "}
              {slot.tabLabel}
            </option>
          ))}
        </select>
      </div>

      {/* Griglia numerata 01 - 11 su Desktop (>= 768px) */}
      <div className="guida-desktop-tabs">
        {allSlots.map((slot, idx) => {
          const isActive = idx === activeIdx;
          const numStr = String(slot.number).padStart(2, "0");

          return (
            <button
              key={slot.id}
              onClick={() => selectTopic(idx)}
              className={`day-tab ${isActive ? "active" : ""}`}
              style={{
                padding: "0.55rem 0.8rem",
                fontSize: "0.84rem",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 900,
                  padding: "0.1rem 0.35rem",
                  borderRadius: "6px",
                  backgroundColor: isActive
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(148,163,184,0.18)",
                }}
              >
                {numStr}
              </span>

              <span
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {slot.emoji} {slot.tabLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Card principale con eventuale foto + testo */}
      <div className="card" style={{ padding: "1.5rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: current.image
              ? "repeat(auto-fit, minmax(260px, 1fr))"
              : "1fr",
            gap: "1.5rem",
            alignItems: "start",
          }}
        >
          {current.image && (
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "0.75rem",
                textAlign: "center",
              }}
            >
              <img
                src={current.image}
                alt={current.title}
                style={{
                  width: "100%",
                  maxHeight: "460px",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              />
            </div>
          )}

          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.6rem",
              }}
            >
              <span className="badge badge-amber">{current.badge}</span>
              <span
                style={{
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "var(--text-muted)",
                }}
              >
                Articolo {String(current.number).padStart(2, "0")} /{" "}
                {TOTAL_ARTICLES}
              </span>
            </div>

            <h2
              style={{
                fontSize: "1.45rem",
                color: "var(--primary)",
                marginBottom: "0.25rem",
              }}
            >
              {current.title}
            </h2>
            <p
              style={{
                fontSize: "0.92rem",
                fontWeight: 600,
                color: "var(--text-muted)",
                marginBottom: "1.1rem",
              }}
            >
              {current.subtitle}
            </p>

            <div
              style={{
                display: "grid",
                gap: "0.85rem",
                lineHeight: 1.65,
                fontSize: "0.96rem",
              }}
            >
              {current.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: 0 }}>
                  {p}
                </p>
              ))}
            </div>

            {/* Bottone Audio opzionale (es. verso del pappagallo) */}
            {current.audioUrl && (
              <div style={{ marginTop: "1.25rem" }}>
                <button
                  type="button"
                  onClick={() => toggleAudio(current.audioUrl)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.65rem 1.1rem",
                    borderRadius: "10px",
                    border: "1px solid #10b981",
                    backgroundColor: isPlayingAudio ? "#065f46" : "#ecfdf5",
                    color: isPlayingAudio ? "#ffffff" : "#065f46",
                    fontWeight: 800,
                    fontSize: "0.88rem",
                    cursor: "pointer",
                  }}
                >
                  {isPlayingAudio ? (
                    <>
                      <Square size={15} /> Ferma audio
                    </>
                  ) : (
                    <>
                      <Volume2 size={17} />{" "}
                      {current.audioLabel || "Ascolta audio"}
                    </>
                  )}
                </button>

                {audioError && (
                  <p
                    style={{
                      marginTop: "0.45rem",
                      fontSize: "0.8rem",
                      color: "#b91c1c",
                    }}
                  >
                    File audio non trovato: aggiungi{" "}
                    <code>public/audio/parakeet.mp3</code> per attivare il
                    suono.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Barra navigazione Avanti / Indietro */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.75rem",
            marginTop: "1.75rem",
            paddingTop: "1rem",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <button
            className="select"
            style={{
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontWeight: 700,
            }}
            onClick={() => goAdjacent(-1)}
          >
            <ChevronLeft size={16} /> Precedente
          </button>

          <button
            className="select"
            style={{
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontWeight: 700,
              backgroundColor: "var(--primary)",
              color: "#fff",
              borderColor: "var(--primary)",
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