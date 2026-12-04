import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  ArrowRight
} from "lucide-react";
import MeteoColonia from "../components/MeteoColonia";
import WhatsNewModal from "../components/WhatsNewModal";

const curiosities = [
  {
    cat: "Drink & Tradizioni",
    emoji: "🍺",
    title: "Kölsch da 0,2 l & il trucco del sottobicchiere",
    text: 'La birra di Colonia si serve rigorosamente nei bicchieri cilindrici da 0,2 l (Stange) perché si sfiata velocemente. Finché non appoggi il sottobicchiere sopra il bicchiere vuoto, il cameriere ("Köbes") continuerà a portartene una nuova senza chiedere!',
  },
  {
    cat: "Goliardia & Misteri",
    emoji: "🍑",
    title: 'Il "Kallendresser" vicino a Heumarkt',
    text: "Tra Alter Markt e Heumarkt, sporgente da una grondaia, c’è una statuetta in bronzo impegnata a fare i suoi bisogni. Secondo la tradizione più nota mostra il sedere al consiglio comunale per protestare contro le tasse; un’altra leggenda racconta invece che il proprietario di casa si stesse vendicando così del vicino del piano di sotto che lo disturbava suonando la tromba!",
  },
  {
    cat: "Storia & Natura",
    emoji: "🏎️",
    title: "Michael Schumacher & la sua collezione privata",
    text: "Nato alle porte di Colonia (a Hürth-Hermülheim) e cresciuto sulla pista di kart di Kerpen, Michael Schumacher ha qui la sua esposizione ufficiale: al Motorworld Köln-Rheinland è custodita la sua collezione privata con monoposto di Formula 1 (tra cui le Ferrari iridate), trofei, caschi e tute originali. Visitabile gratuitamente.",
  },
  {
    cat: "Goliardia & Misteri",
    emoji: "😳",
    title: "La scultura proibita sulla torre del Rathaus",
    text: "Guardando bene tra le oltre 100 statue sulla facciata della torre del Municipio (proprio sotto l’arcivescovo Konrad von Hochstaden), spunta una figura contorta in un esplicito atto di auto-erotismo: leggenda vuole sia stata la vendetta di uno scalpellino non pagato.",
  },
  {
    cat: "Storia & Natura",
    emoji: "🌉",
    title: "Perché i ponti di Colonia sono verdi?",
    text: 'Quella tonalità specifica si chiama ufficialmente "Kölner Grün" e fu scelta da Konrad Adenauer quando era sindaco di Colonia (1917–1933), molto prima di diventare nel 1949 il primo Cancelliere della Germania Ovest.',
  },
  {
    cat: "Storia & Natura",
    emoji: "🚗",
    title: 'L’auto cementata sui Ringe ("Ruhender Verkehr")',
    text: 'All’altezza di Hohenzollernring 22-24 c’è una vera Opel Kapitän completamente inglobata in un blocco di cemento armato: è "Ruhender Verkehr" (Traffico fermo), celebre scultura dell’artista Wolf Vostell (1932–1998) realizzata nel 1969 come critica al consumismo e al traffico automobilistico.',
  },
  {
    cat: "Storia & Natura",
    emoji: "🦜",
    title: "I 3.000 pappagalli selvatici di Colonia",
    text: "Non stupirti se vedi stormi verdi tropicali tra gli alberi: a Colonia vivono circa 3.000 parrocchetti dal collare (Halsbandsittiche) perfettamente adattati al clima del Reno.",
  },
  {
    cat: "Storia & Natura",
    emoji: "🧙‍♂️",
    title: "Gli Heinzelmännchen",
    text: "La celeberrima poesia sui folletti (Heinzelmännchen) che di notte lavoravano al posto degli artigiani di Colonia fu scritta nel 1836 da August Kopisch di Breslavia — che con ogni probabilità non aveva mai nemmeno visitato la città.",
  },
  {
    cat: "Storia & Natura",
    emoji: "🧴",
    title: 'Perché si dice "Acqua di Colonia"?',
    text: 'Nel 1709 l’italiano Giovanni Maria Farina fondò proprio qui la fabbrica di profumi più antica al mondo e battezzò la sua fragranza "Eau de Cologne" in onore della sua nuova città: è da quel profumo — di cui Napoleone consumava flaconi interi ogni settimana — che deriva il nome italiano "Acqua di Colonia".',
  },
  {
    cat: "Drink & Tradizioni",
    emoji: "🎭",
    title: "Carnevale: l’11/11 e la maglia dell’1. FC Köln",
    text: 'A Colonia il Carnevale è la "quinta stagione" e inizia l’11 novembre alle 11:11. La febbre è tale che persino la squadra di calcio cittadina (1. FC Köln) scende in campo con una divisa speciale dedicata al Carnevale.',
  },
  {
    cat: "Duomo",
    emoji: "🏗️",
    title: "632 anni di lavori (e non finirà mai)",
    text: 'La costruzione del Duomo è durata 632 anni (dal 1248 al 1880), ma le impalcature non spariscono mai: per via dei continui restauri, a Colonia si dice che "quando il Duomo sarà finito, finirà il mondo".',
  },
  {
    cat: "Duomo",
    emoji: "🖤",
    title: "Il Duomo sarebbe chiaro (ma non viene pulito)",
    text: "Il Duomo di Colonia è costruito con pietre chiare annerite nei secoli da smog e fuliggine. Non viene ripulito per tre motivi: pulirlo rovinerebbe la pietra porosa e la sua patina protettiva, costerebbe decine di milioni di euro e — essendo stato costruito in 632 anni con oltre 50 tipi di pietra provenienti da cave diverse — una volta pulito non avrebbe un colore uniforme.",
  },
  {
    cat: "Duomo",
    emoji: "🏆",
    title: "Ex edificio più alto del mondo",
    text: "Con i suoi 157 metri d’altezza, al momento del completamento nel 1880 il Duomo era la costruzione più alta del pianeta. Oggi resta comunque la terza chiesa più alta al mondo.",
  },
  {
    cat: "Duomo",
    emoji: "📏",
    title: "Due torri quasi gemelle (4 cm di differenza)",
    text: "A prima vista sembrano identiche, ma la torre nord del Duomo supera la torre sud di esattamente quattro centimetri.",
  },
  {
    cat: "Duomo",
    emoji: "🔔",
    title: "Una campana da 24 tonnellate",
    text: 'La Campana del Duomo ("Petersglocke"), fusa nel 1923 ad Apolda in Turingia, pesa circa 24 tonnellate ed è la campana oscillante più grande del mondo.',
  },
];

const quizQuestions = [
  {
    question: "Come fai capire al cameriere (Köbes) che non vuoi più birra Kölsch?",
    options: [
      "Alzi la mano e dici 'Danke'",
      "Appoggi il sottobicchiere sopra il bicchiere vuoto",
      "Capovolgi il bicchiere sul tavolo",
    ],
    answerIdx: 1,
    explanation:
      "Finché non metti il sottobicchiere (Bierdeckel) sul bicchiere, il Köbes continuerà a portartene una fresca senza chiedere!",
  },
  {
    question: "Quanto sono alte le due torri del Duomo di Colonia?",
    options: [
      "Esattamente identiche (157 m ciascuna)",
      "La torre nord supera la sud di 4 centimetri",
      "La torre sud è più alta di 3 metri",
    ],
    answerIdx: 1,
    explanation:
      "Sembrano gemelle, ma la torre nord misura 157,38 m mentre la sud è alta 157,34 m: esattamente 4 cm di differenza.",
  },
  {
    question: "Quale di questa tre regole vige a casa di Carlotta?",
    options: [
      "Si entra rigorosamente senza scarpe",
      "Bisogna portare una Kölsch al gatto",
      "Coprifuoco alle 22:00",
    ],
    answerIdx: 0,
    explanation:
      "Si entra rigorosamente senza scarpe!",
  },
  {
    question: "Quanti gradini bisogna salire per arrivare in cima alla torre del Duomo?",
    options: [
      "312 gradini",
      "533 gradini",
      "780 gradini",
    ],
    answerIdx: 1,
    explanation:
      "533 gradini a chiocciola per arrivare a circa 100 metri d'altezza con vista panoramica sul Reno.",
  },
  {
    question: "Chi ha scelto il celebre verde ('Kölner Grün') dei ponti di Colonia?",
    options: [
      "Konrad Adenauer quando era sindaco di Colonia",
      "Napoleone Bonaparte nel 1804",
      "L'architetto del Duomo",
    ],
    answerIdx: 0,
    explanation:
      "Konrad Adenauer lo scelse da sindaco (1917–1933), ben prima di diventare Cancelliere della Germania Ovest.",
  },
];

export default function MostriInGita() {
  // const [timeLeft, setTimeLeft] = useState({
  //   days: 0,
  //   hours: 0,
  //   mins: 0,
  //   secs: 0,
  // });
  const [curiosityCat, setCuriosityCat] = useState("Tutte");
  const [curiosityIdx, setCuriosityIdx] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = quizQuestions[quizIdx];

  const handleQuizAnswer = (optIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    if (optIdx === currentQuestion.answerIdx) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIdx + 1 < quizQuestions.length) {
      setQuizIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  // useEffect(() => {
  //   const target = new Date("2026-12-04T09:35:00").getTime();
  //   const updateTimer = () => {
  //     const diff = Math.max(0, target - Date.now());
  //     setTimeLeft({
  //       days: Math.floor(diff / (1000 * 60 * 60 * 24)),
  //       hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
  //       mins: Math.floor((diff / 1000 / 60) % 60),
  //       secs: Math.floor((diff / 1000) % 60),
  //     });
  //   };
  //   updateTimer();
  //   const id = setInterval(updateTimer, 1000);
  //   return () => clearInterval(id);
  // }, []);

  const categories = [
    "Tutte",
    "Duomo",
    "Drink & Tradizioni",
    "Goliardia & Misteri",
    "Storia & Natura",
  ];
  const filteredCuriosities =
    curiosityCat === "Tutte"
      ? curiosities
      : curiosities.filter((c) => c.cat === curiosityCat);

  const safeIdx = curiosityIdx % filteredCuriosities.length;
  const activeCuriosity = filteredCuriosities[safeIdx];

  const handleCatChange = (cat) => {
    setCuriosityCat(cat);
    setCuriosityIdx(0);
  };

  const nextCuriosity = () => {
    setCuriosityIdx((prev) => (prev + 1) % filteredCuriosities.length);
  };

  const prevCuriosity = () => {
    setCuriosityIdx(
      (prev) =>
        (prev - 1 + filteredCuriosities.length) % filteredCuriosities.length,
    );
  };

  const randomCuriosity = () => {
    if (filteredCuriosities.length <= 1) return;
    let next = Math.floor(Math.random() * filteredCuriosities.length);
    if (next === safeIdx) next = (next + 1) % filteredCuriosities.length;
    setCuriosityIdx(next);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      <WhatsNewModal />
      {/* =========================================================
          SEZIONE 1: HERO & COUNTDOWN
         ========================================================= */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-emerald-950/60 via-slate-950 to-slate-950 px-6 py-20 text-center">
        <div aria-hidden="true" className="pointer-events-none">
          <span
            className="snowflake text-sm"
            style={{
              left: "10%",
              animationDuration: "9s",
              animationDelay: "0s",
            }}
          >
            ❄
          </span>
          <span
            className="snowflake text-xs"
            style={{
              left: "26%",
              animationDuration: "12s",
              animationDelay: "2s",
            }}
          >
            •
          </span>
          <span
            className="snowflake text-base"
            style={{
              left: "48%",
              animationDuration: "10s",
              animationDelay: "4s",
            }}
          >
            ❄
          </span>
          <span
            className="snowflake text-xs"
            style={{
              left: "72%",
              animationDuration: "11s",
              animationDelay: "1s",
            }}
          >
            •
          </span>
          <span
            className="snowflake text-sm"
            style={{
              left: "88%",
              animationDuration: "9.5s",
              animationDelay: "3s",
            }}
          >
            ❄
          </span>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-6">
            🇩🇪 Colonia • 04 - 08 Dicembre 2026 🇩🇪
          </div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-white mb-10">
            Mostri in Gita:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-400">
              Colonia
            </span>{" "}
            🎄👾
          </h1>

          {/* Countdown Box */}
         {/*
          </div> <div className="max-w-2xl mx-auto bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl mb-10">
            <div className="grid grid-cols-4 gap-3 sm:gap-5">
              {[
                { label: "Giorni", val: timeLeft.days },
                { label: "Ore", val: timeLeft.hours },
                { label: "Minuti", val: timeLeft.mins },
                { label: "Secondi", val: timeLeft.secs },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-emerald-950/70 border border-emerald-700/40 rounded-2xl py-4 px-2"
                >
                  <div className="text-3xl sm:text-5xl font-black text-amber-400 tabular-nums">
                    {String(item.val).padStart(2, "0")}
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-200/80 mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
*/}
          <MeteoColonia dark/>
        </div>
      </section>

      {/* =========================================================
          SEZIONE 2: IDENTIKIT DELLA SPEDIZIONE
         ========================================================= */}
      <section className="max-w-5xl mx-auto px-6 py-16 border-b border-slate-800/80">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            I numeri della gita
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { emoji: "👹", stat: "16 Mostri" },
            { emoji: "👾", stat: "2 Mostriciattoli" },
            { emoji: "🌙", stat: "3 Notti" },
            { emoji: "🏰", stat: "1 Castello" },
          ].map((card) => (
            <div
              key={card.stat}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl py-8 px-6 flex flex-col items-center justify-center text-center hover:border-slate-700 transition-colors"
            >
              <div className="text-4xl mb-4">{card.emoji}</div>
              <div className="text-2xl sm:text-3xl font-black text-amber-400 tracking-tight leading-snug">
                {card.stat}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
          <Link
            to="/programma"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-7 py-3.5 rounded-xl transition-transform hover:scale-105 shadow-lg shadow-amber-400/20"
          >
            <Calendar className="w-5 h-5" />
            Vedi programma completo
          </Link>
          <Link
            to="/guida"
            className="inline-flex items-center gap-2 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-600/50 text-emerald-200 font-bold px-6 py-3.5 rounded-xl transition-all hover:scale-105"
          >
            📖 Guida e cultura locale
          </Link>
        </div>
      </section>

      {/* =========================================================
          SEZIONE 3: LE 3 REGOLE D'ORO DEI MOSTRI (COMMENTATA)
         ========================================================= */}
      {/*
      <section className="max-w-5xl mx-auto px-6 py-16 border-b border-slate-800/80">
        <div className="text-center mb-10">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
            Checklist prima della partenza
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Tre compiti per i mostri
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="urgent-card-red relative bg-gradient-to-br from-red-950/40 via-slate-900/95 to-slate-900 border-2 border-red-500/80 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-300 border border-red-500/50">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  ⚠️ Scadenza 28/11
                </span>
                <span className="text-2xl font-black text-red-500/40">01</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Scegli un piatto
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed mb-5">
                Il ristorante{" "}
                <strong className="text-red-300">Moselstübchen</strong> richiede
                un pre-ordine: scegli dal menù un piatto principale (eventuali
                antipasti e bevande si ordinano al ristorante).
              </p>
            </div>
            <Link
              to="/menu-moselstuebchen"
              className="inline-flex items-center gap-1.5 text-sm font-black text-red-400 hover:text-red-300"
            >
              Guarda il menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="urgent-card-red relative bg-gradient-to-br from-red-950/40 via-slate-900/95 to-slate-900 border-2 border-red-500/80 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/50">
                  🏰 Scadenza 28/11
                </span>
                <span className="text-2xl font-black text-amber-400/40">
                  02
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Comprare i biglietti
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed mb-5">
                Per il castello sull’acqua di{" "}
                <strong className="text-amber-300">Burg Satzvey</strong> con
                mercatino natalizio medievale sono disponibili pochi biglietti.
              </p>
            </div>
            <Link
              to="/programma?giorno=06/12"
              className="inline-flex items-center gap-1.5 text-sm font-black text-amber-400 hover:text-amber-300"
            >
              Vedi dettagli tappa <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                  🎫 Risparmio Gruppo
                </span>
                <span className="text-2xl font-black text-slate-700">03</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Trasporti furbi
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                Gruppi da 5 con <strong>KVB 24h</strong> in città e{" "}
                <strong>NRW 24h</strong> per DUS. Meno spesa, più Glühwein!
              </p>
            </div>
            <Link
              to="/trasporti"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 hover:text-amber-300"
            >
              Confronta i trasporti <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
       <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
          <Link
            to="/programma"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-7 py-3.5 rounded-xl transition-transform hover:scale-105 shadow-lg shadow-amber-400/20"
          >
            <Calendar className="w-5 h-5" />
            Vedi programma completo
          </Link>

          <Link
            to="/guida"
            className="inline-flex items-center gap-2 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-600/50 text-emerald-200 font-bold px-6 py-3.5 rounded-xl transition-all hover:scale-105"
          >
            📖 Guida &amp; Cultura Locale
          </Link>
        </div>
      </section>
      */}

      {/* =========================================================
          SEZIONE 4: CURIOSITÀ & SEGRETI DI COLONIA (CAROSELLO)
         ========================================================= */}
      <section className="max-w-4xl mx-auto px-6 py-16 border-b border-slate-800/80">
        <div className="text-center mb-8">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
            Lo sapevi che...? {curiosities.length} perle locali
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Segreti e curiosità di Colonia 🧐
          </h2>
        </div>

        {/* Filtri categoria */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCatChange(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                curiosityCat === cat
                  ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Card attiva */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl">
          <div className="flex items-center justify-between gap-2 mb-5">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
              {activeCuriosity.cat}
            </span>
            <span className="text-xs font-bold text-slate-400 tabular-nums">
              {safeIdx + 1} / {filteredCuriosities.length}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left min-h-[140px]">
            <div className="text-5xl sm:text-6xl shrink-0">
              {activeCuriosity.emoji}
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white mb-2.5">
                {activeCuriosity.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {activeCuriosity.text}
              </p>
            </div>
          </div>

          {/* Controlli Carosello */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-8 pt-5 border-t border-slate-800/80">
            <div className="flex items-center gap-2">
              <button
                onClick={prevCuriosity}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Precedente
              </button>
              <button
                onClick={nextCuriosity}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer transition-colors"
              >
                Prossima <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* <button
              onClick={randomCuriosity}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-emerald-400 text-xs font-bold cursor-pointer transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" /> Curiosità a caso
            </button> */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={randomCuriosity}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-emerald-400 text-xs font-bold cursor-pointer transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" /> Curiosità a caso
              </button>

              <Link
                to="/guida"
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors"
              >
                Leggi la guida completa <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SEZIONE 5: QUIZ DEI MOSTRI SU COLONIA
         ========================================================= */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-8">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
            Sfida pre-partenza
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Quanto ne sai su Colonia? 🧠
          </h2>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-9 shadow-2xl">
          {!quizFinished ? (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-4">
                <span>
                  Domanda {quizIdx + 1} di {quizQuestions.length}
                </span>
                <span className="text-amber-400">Punteggio: {quizScore}</span>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-white mb-6">
                {currentQuestion.question}
              </h3>

              <div className="space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === currentQuestion.answerIdx;
                  const isSelected = idx === selectedOption;

                  let btnStyle =
                    "bg-slate-950/80 border-slate-800 text-slate-200 hover:border-amber-400/50";
                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle =
                        "bg-emerald-950/80 border-emerald-400 text-emerald-200";
                    } else if (isSelected) {
                      btnStyle = "bg-red-950/80 border-red-500 text-red-200";
                    } else {
                      btnStyle =
                        "bg-slate-950/40 border-slate-800/50 text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswer(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left px-5 py-3.5 rounded-2xl border font-semibold text-sm sm:text-base transition-all cursor-pointer ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="mt-6 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-slate-300 leading-relaxed">
                  <strong className="text-amber-400 block mb-1">
                    {selectedOption === currentQuestion.answerIdx
                      ? "✅ Esatto!"
                      : "❌ Risposta sbagliata!"}
                  </strong>
                  {currentQuestion.explanation}

                  <div className="mt-4 text-right">
                    <button
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl cursor-pointer transition-colors"
                    >
                      {quizIdx + 1 < quizQuestions.length
                        ? "Prossima domanda"
                        : "Vedi risultato"}{" "}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-4">
              <div className="text-5xl mb-4">
                {quizScore >= 4 ? "🏆" : quizScore >= 2 ? "🍺" : "👾"}
              </div>
              <h3 className="text-2xl font-black text-white mb-2">
                Hai totalizzato {quizScore} su {quizQuestions.length}!
              </h3>
              <p className="text-slate-300 text-sm sm:text-base mb-6">
                {quizScore >= 4
                  ? "Mostro esperto! Sei pronto a fare da guida ufficiale a Colonia."
                  : quizScore >= 2
                  ? "Buon risultato! Ripassa un po' nella sezione Guida & Cultura prima del volo."
                  : "Serve un ripasso urgente davanti a una Kölsch fresca!"}
              </p>
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm px-6 py-3 rounded-xl cursor-pointer transition-colors"
              >
                Rigioca il quiz
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer minimal */}
      {/* Footer minimal */}
      <footer className="border-t border-slate-800/80 py-8 px-6 text-center text-xs text-slate-500">
        <div className="flex flex-wrap justify-center gap-5 mb-3 text-slate-400 font-medium">
          <Link to="/programma" className="hover:text-amber-400">
            Programma
          </Link>
          <Link to="/trasporti" className="hover:text-amber-400">
            Trasporti
          </Link>
          <Link to="/guida" className="hover:text-amber-400">
            Guida &amp; Cultura
          </Link>
        </div>
        <p>Mostri in Gita a Colonia 04-08 Dicembre 2026</p>
      </footer>
    </div>
  );
}