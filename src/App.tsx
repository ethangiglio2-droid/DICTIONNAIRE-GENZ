import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, TrendingUp, Info, Edit3, User, Share2, Bookmark, Play, Network, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { LEXICON_DATA, LexiconEntry } from './data';

// --- Components ---

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 h-16 bg-[#0a0a0a] border-b border-[#1e293b] shadow-lg">
      <Link to="/" className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white italic">L</div>
        <span className="text-lg font-semibold tracking-tight uppercase text-white">Lexique <span className="text-blue-500 text-xs ml-2 font-normal hidden sm:inline">v2.4.0</span></span>
      </Link>
      <div className="hidden md:flex items-center space-x-8">
        <Link 
          to="/" 
          className={`tracking-widest text-[10px] uppercase font-bold transition-all duration-300 ${isActive('/') ? 'text-blue-400 border-b border-blue-400 pb-1' : 'text-slate-400 hover:text-slate-100'}`}
        >
          Flux
        </Link>
        <Link 
          to="/trends" 
          className={`tracking-widest text-[10px] uppercase font-bold transition-all duration-300 ${isActive('/trends') ? 'text-blue-400 border-b border-blue-400 pb-1' : 'text-slate-400 hover:text-slate-100'}`}
        >
          Tendances
        </Link>
        <Link 
          to="/contribute" 
          className={`tracking-widest text-[10px] uppercase font-bold transition-all duration-300 ${isActive('/contribute') ? 'text-blue-400 border-b border-blue-400 pb-1' : 'text-slate-400 hover:text-slate-100'}`}
        >
          Contribuer
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-slate-400 hover:text-blue-400 transition-colors">
          <User size={18} />
        </button>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="w-full py-10 px-8 flex flex-col md:flex-row justify-between items-center bg-[#050505] border-t border-[#1e293b] mt-20">
    <div className="font-mono text-[10px] tracking-tighter uppercase text-slate-600 mb-md md:mb-0">
      LEXIQUE DE LA GÉNÉRATION Z // ÉDITION NUMÉRIQUE © 2024
    </div>
    <div className="flex gap-8">
      <a href="#" className="font-mono text-[10px] tracking-tighter uppercase text-slate-500 hover:text-blue-400 transition-colors">Legal</a>
      <a href="#" className="font-mono text-[10px] tracking-tighter uppercase text-slate-500 hover:text-blue-400 transition-colors">Archive</a>
      <a href="#" className="font-mono text-[10px] tracking-tighter uppercase text-slate-500 hover:text-blue-400 transition-colors">Protocol</a>
    </div>
    <div className="mt-md md:mt-0 flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
      <span className="font-mono text-[10px] text-blue-500 uppercase">Archive sécurisée</span>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const wordOfTheDay = LEXICON_DATA[0];

  const filteredResults = search.trim() 
    ? LEXICON_DATA.filter(item => item.term.toLowerCase().includes(search.toLowerCase())).slice(0, 5)
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = LEXICON_DATA.find(item => item.term.toLowerCase() === search.trim().toLowerCase());
    if (found) navigate(`/word/${found.id}`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-16"
    >
      <section className="relative h-[614px] flex flex-col items-center justify-center px-4 text-center overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#3b82f60a_0%,_transparent_70%)] opacity-30"></div>
        </div>
        <div className="relative z-10 w-full max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-10 tracking-tighter italic text-white">
            Archives <span className="text-blue-500">Globales</span>
          </h1>
          <div className="relative">
            <form onSubmit={handleSearch} className="relative group z-10">
              <input 
                type="text" 
                value={search}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#111111] border border-[#1e293b] rounded py-5 px-8 text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600" 
                placeholder="Rechercher un terme (ex: Rizz, Sigma, Aura)..." 
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-4">
                <span className="text-slate-700 text-[10px] font-mono hidden sm:block tracking-widest uppercase">Index Search</span>
                <Search className="text-slate-500 group-focus-within:text-blue-500 transition-colors" size={18} />
              </div>
            </form>

            <AnimatePresence>
              {isFocused && filteredResults.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 w-full mt-2 bg-[#0a0a0a] border border-[#1e293b] rounded shadow-2xl overflow-hidden z-20"
                >
                  {filteredResults.map(item => (
                    <button 
                      key={item.id}
                      onClick={() => navigate(`/word/${item.id}`)}
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#111111] transition-colors border-b border-[#1e293b] last:border-b-0 text-left"
                    >
                      <div>
                        <span className="text-white font-bold uppercase italic tracking-tighter mr-4">{item.term}</span>
                        <span className="text-[10px] text-slate-600 font-mono hidden sm:inline">{item.type}</span>
                      </div>
                      <ArrowUpRight size={14} className="text-slate-800" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 px-8">
        {/* Word of the Day Card */}
        <div className="md:col-span-5 lg:col-span-4 flex flex-col">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Aujourd'hui dans l'Index</span>
          </div>
          <div className="border border-[#1e293b] bg-[#0a0a0a] p-10 relative overflow-hidden group rounded-sm shadow-2xl">
            <div className="absolute top-0 right-0 p-4">
              <span className="font-mono text-[10px] text-slate-700 uppercase">REF_{wordOfTheDay.id}</span>
            </div>
            <div className="text-blue-500 font-mono text-xs mb-2">{wordOfTheDay.phonetic}</div>
            <h2 className="text-5xl font-bold text-white mb-6 italic tracking-tighter">{wordOfTheDay.term}</h2>
            
            <div className="flex gap-2 mb-8">
              <span className="px-2 py-1 bg-slate-800 text-[10px] rounded text-slate-300 uppercase font-semibold">{wordOfTheDay.type}</span>
              <span className="px-2 py-1 bg-blue-900/10 text-[10px] rounded text-blue-400 border border-blue-800/30 uppercase font-semibold">Tendance</span>
            </div>

            <div className="border-l border-slate-800 pl-6 space-y-8">
              <div>
                <h3 className="text-[10px] uppercase tracking-widest text-slate-600 font-bold mb-2">Définition</h3>
                <p className="text-slate-300 leading-relaxed text-md font-medium">
                  {wordOfTheDay.definition}
                </p>
              </div>
              <div className="bg-blue-500/5 p-5 rounded border border-blue-500/10 italic">
                <p className="text-sm text-slate-400 leading-relaxed">
                  "{wordOfTheDay.usageJournal[0].context} {wordOfTheDay.usageJournal[0].response}"
                </p>
                <p className="text-[9px] text-slate-600 mt-2 font-mono uppercase tracking-widest">Source: {wordOfTheDay.origin}</p>
              </div>
            </div>
            <div className="mt-10 flex items-center justify-between">
              <div className="flex gap-4">
                <Share2 size={16} className="text-slate-600 hover:text-blue-400 cursor-pointer transition-colors" />
                <Bookmark size={16} className="text-slate-600 hover:text-blue-400 cursor-pointer transition-colors" />
              </div>
              <Link to={`/word/${wordOfTheDay.id}`} className="text-blue-400 font-bold text-[10px] hover:underline underline-offset-4 uppercase tracking-widest">
                Détails complets
              </Link>
            </div>
          </div>
        </div>

        {/* Trending Grid */}
        <div className="md:col-span-7 lg:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sommaire des Tendances</h2>
            <Link to="/trends" className="text-[10px] text-blue-500 hover:underline transition-colors uppercase font-bold tracking-widest">Voir tout</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LEXICON_DATA.map((item, idx) => (
              <Link key={item.id} to={`/word/${item.id}`} className="border border-[#1e293b] bg-[#080808] p-8 hover:bg-[#111111] transition-all group rounded-sm">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors uppercase italic tracking-tighter">{item.term}</h3>
                  <span className="font-bold text-[40px] text-[#111111] leading-none group-hover:text-blue-500/5 transition-colors">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <div className="text-blue-500 font-mono text-[10px] mb-3">{item.phonetic}</div>
                <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">{item.definition}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-1 h-3 bg-blue-500"></div>
                    <div className="w-1 h-3 bg-blue-500"></div>
                    <div className={`${idx > 2 ? 'bg-slate-800' : 'bg-blue-500'} w-1 h-3`}></div>
                  </div>
                  <span className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Diffusion {item.viralStatus}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 relative h-48 border border-[#1e293b] overflow-hidden group rounded-sm">
            <img 
              alt="Retro hardware" 
              className="w-full h-full object-cover grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-1000" 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <p className="font-mono text-[9px] text-blue-500 tracking-widest uppercase mb-1">Index Status: Synchronized</p>
              <h4 className="text-xl font-bold text-white uppercase tracking-tighter italic">Contribuer à l'archive</h4>
              <Link to="/contribute" className="mt-2 inline-block text-[10px] text-slate-500 hover:text-blue-400 transition-colors uppercase font-bold tracking-widest">Ouvrir le terminal de rédaction →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 bg-[#0a0a0a] border-t border-[#1e293b] mt-20">
        <div className="max-w-3xl mx-auto text-center">
          <span className="font-mono text-[10px] text-slate-700 uppercase tracking-widest mb-4 block">Bulletin d'Information</span>
          <h2 className="text-4xl font-bold text-white mb-8 tracking-tighter uppercase italic">Veille Sémantique Hebdomadaire</h2>
          <form className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto border border-[#1e293b] focus-within:border-blue-500 transition-colors rounded-sm overflow-hidden shadow-2xl">
            <input 
              className="flex-grow bg-[#050505] px-6 py-4 font-mono text-sm focus:outline-none text-slate-300" 
              placeholder="votre_adresse@email.com" 
              type="email" 
            />
            <button className="bg-blue-600 text-white px-8 py-4 font-bold text-[10px] uppercase hover:bg-blue-500 transition-colors tracking-widest">S'abonner</button>
          </form>
        </div>
      </section>
    </motion.div>
  );
};

const DefinitionPage = () => {
  const { id } = useParams();
  const entry = LEXICON_DATA.find(e => e.id === id);

  if (!entry) return <div className="pt-24 text-center font-mono py-20 text-neutral-500">ENTRY_NOT_FOUND: {id}</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-16 px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 pt-32 min-h-screen relative overflow-hidden"
    >
      <div className="absolute top-24 right-8 text-[180px] font-bold text-[#0a0a0a] select-none leading-none z-0">
        0{LEXICON_DATA.findIndex(e => e.id === id) + 1}.
      </div>

      <div className="lg:col-span-8 space-y-12 relative z-10">
        <header className="space-y-4">
          <div className="text-blue-500 font-mono text-sm mb-2">{entry.phonetic}</div>
          <h1 className="text-7xl md:text-8xl font-bold text-white leading-tight tracking-tighter italic uppercase">{entry.term}</h1>
          <div className="flex items-center gap-4">
            <span className="px-2 py-1 bg-slate-800 text-[10px] rounded text-slate-300 uppercase font-bold">{entry.type}</span>
            <span className="px-2 py-1 bg-blue-900/20 text-[10px] rounded text-blue-400 border border-blue-800/50 uppercase font-bold tracking-widest">Défini par l'Index</span>
          </div>
        </header>

        <div className="border-l border-slate-700 pl-8 space-y-10">
          <div>
            <h3 className="text-[10px] uppercase tracking-widest text-slate-600 font-bold mb-4">Définition</h3>
            <p className="text-2xl text-slate-200 leading-relaxed max-w-2xl font-light">
              {entry.definition}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-8">
            <div className="space-y-2">
              <h3 className="text-[10px] uppercase tracking-widest text-slate-600 font-bold mb-2">Origine & Étude</h3>
              <p className="text-md text-slate-400 italic">Plateformes {entry.origin}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-[10px] uppercase tracking-widest text-slate-600 font-bold mb-2">Registre Langagier</h3>
              <p className="text-md text-slate-400">Culture Vernaculaire / Argot Digital</p>
            </div>
          </div>
        </div>

        <section className="space-y-8">
          <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Contexte d'utilisation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {entry.usageJournal.map((log, idx) => (
              <div key={idx} className="bg-[#0b0b0b] border border-[#1e293b] p-6 rounded-sm shadow-xl">
                <p className="text-md text-slate-400 italic leading-relaxed">
                  "{log.context}" <br/>
                  {log.response && <span className="text-blue-400 mt-2 block font-bold">{log.response}</span>}
                </p>
                <div className="mt-6 pt-4 border-t border-slate-900 flex items-center justify-between">
                  <span className="font-mono text-[9px] text-slate-600 uppercase tracking-widest">ID_{log.user}</span>
                  <span className="text-[9px] text-slate-700 font-mono">LOG_TIMESTAMP: {log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[#1e293b] pt-12">
          <div className="flex flex-col sm:flex-row justify-between items-end gap-8">
            <div className="space-y-2">
              <h3 className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">Diffusion dans le Lexique</h3>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`w-2 h-4 ${i <= 4 ? 'bg-blue-600' : 'bg-slate-800'}`}></div>
                ))}
              </div>
              <p className="text-3xl font-bold text-white tracking-tighter italic">{entry.viralStatus}</p>
            </div>
          </div>
        </section>
      </div>

      <aside className="lg:col-span-4 space-y-16 relative z-10">
        <div className="space-y-8">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3">
            <Network size={14} className="text-blue-500" /> Voir aussi
          </h3>
          <div className="space-y-1">
            {entry.relatedTerms.map((term, idx) => (
              <Link 
                key={idx} 
                to="/"
                className="block py-3 px-4 hover:bg-[#111111] border-l-2 border-transparent hover:border-blue-500 text-slate-400 hover:text-blue-400 transition-all font-bold text-xs uppercase tracking-widest"
              >
                <div className="flex justify-between items-center">
                  <span>{term}</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-[#0b0b0b] border border-[#1e293b] p-6 rounded-sm">
          <h4 className="text-[10px] uppercase tracking-widest text-blue-500 font-bold mb-4">Notes Linguistiques</h4>
          <p className="text-xs text-slate-400 leading-relaxed italic">
            L'archive documente l'évolution morphologique des termes issus des plateformes {entry.origin}. Chaque occurrence est un échantillon sémantique unique.
          </p>
        </div>

        <button className="w-full py-5 bg-blue-600 text-white font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-blue-500 transition-all shadow-blue-900/20 shadow-xl flex items-center justify-center gap-3">
          <Edit3 size={14} /> Soumettre une révision
        </button>
      </aside>
    </motion.div>
  );
};

const TrendsPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 px-8 max-w-7xl mx-auto min-h-screen pt-32"
    >
      <header className="mb-16">
        <h1 className="text-5xl font-bold text-white mb-2 tracking-tighter uppercase italic">Tendances</h1>
        <p className="text-slate-600 font-mono text-[10px] uppercase tracking-widest">Protocol Index: Rankings_v4.02</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <section className="lg:col-span-8">
          <div className="flex items-center justify-between mb-8 border-b border-[#1e293b] pb-2">
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Top Terminologies</h2>
            <span className="text-[10px] font-mono text-slate-800">Period: Last 24H</span>
          </div>
          <div className="space-y-3">
            {LEXICON_DATA.map((item, idx) => (
              <div key={item.id} className="bg-[#0a0a0a] border border-[#1e293b] group p-6 flex items-center justify-between hover:bg-[#111111] transition-all duration-300">
                <div className="flex items-center gap-8">
                  <span className="font-mono text-4xl text-[#111111] group-hover:text-blue-500/20 transition-colors">{String(idx+1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white uppercase italic tracking-tighter group-hover:text-blue-500 transition-colors">{item.term}</h3>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="font-mono text-[10px] text-slate-700 border border-[#1e293b] px-2 py-[1px]">{item.type}</span>
                      <span className="font-mono text-[10px] text-blue-400 group-hover:text-blue-300 uppercase font-bold">Vol. {idx === 0 ? 'Extrême' : idx === 1 ? 'Croissant' : 'Stable'}</span>
                    </div>
                  </div>
                </div>
                <div className="w-32 flex flex-col items-end gap-2">
                  <div className="w-full h-[1px] bg-slate-900 relative">
                    <div className="absolute inset-0 bg-blue-600" style={{ width: `${100 - (idx * 15)}%` }}></div>
                  </div>
                  <span className="font-mono text-[9px] text-slate-700 tracking-widest uppercase">{item.reach} queries</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-4">
          <div className="flex items-center justify-between mb-8 border-b border-[#1e293b] pb-2">
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Contributeurs Certifiés</h2>
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-[#0a0a0a] border border-[#1e293b] p-4 flex items-center gap-6 group cursor-pointer hover:bg-[#111111] transition-all">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full border border-[#1e293b] bg-black p-[2px] grayscale group-hover:grayscale-0 transition-all overflow-hidden">
                    <img className="object-cover w-full h-full opacity-40" src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${i * 123}`} alt="avatar" />
                  </div>
                  {i === 1 && <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-black"></div>}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-slate-200 text-sm group-hover:text-blue-400 transition-colors">@curator_{i}</h4>
                    <span className="font-mono text-[9px] text-slate-700">{150 - (i*20)} DEFS</span>
                  </div>
                  <p className="text-[9px] text-slate-600 font-mono mt-1 uppercase tracking-widest">Spécialiste Sémantique</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 border border-dashed border-[#1e293b] bg-[#080808a2] text-center">
            <p className="font-mono text-[9px] text-slate-700 mb-6 uppercase tracking-widest">Accès contribution ouvert</p>
            <Link to="/contribute" className="w-full inline-block py-3 px-6 border border-blue-500 text-blue-500 font-bold text-[10px] uppercase hover:bg-blue-500 hover:text-white transition-all tracking-widest">
              Soumettre un terme
            </Link>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

const ContributePage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 px-8 min-h-screen max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 pt-32"
    >
      <section className="lg:col-span-8">
        <header className="mb-16">
          <span className="font-mono text-[10px] text-blue-500 uppercase tracking-widest mb-4 block">Contribution de l'Index // v2.4.0</span>
          <h1 className="text-5xl font-bold text-white mb-6 tracking-tighter uppercase italic">Soumettre un terme</h1>
          <p className="text-lg text-slate-500 max-w-xl font-medium leading-relaxed">
            Saisissez les paramètres sémantiques du nouveau lexème. La précision est de rigueur pour maintenir l'intégrité de l'archive digitale.
          </p>
        </header>
        
        <form onSubmit={handleSubmit} className="space-y-12">
          <div className="flex flex-col space-y-2">
            <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Lexème (Mot)</label>
            <input 
              required
              className="bg-transparent border-b border-[#1e293b] py-6 text-4xl font-bold text-white w-full focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-900 italic tracking-tighter uppercase" 
              placeholder="Ex: Rizz, Banger..." 
              type="text" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Phonétique</label>
              <input 
                className="bg-transparent border-b border-[#1e293b] py-4 text-lg font-mono text-slate-400 w-full focus:outline-none focus:border-blue-500 transition-colors" 
                placeholder="/pʁɔ.nɔ̃.sja.sjɔ̃/" 
                type="text" 
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Nature Grammaticale</label>
              <select className="bg-black border-b border-[#1e293b] py-4 text-lg text-slate-300 w-full focus:outline-none focus:border-blue-500 appearance-none cursor-pointer uppercase font-bold tracking-tighter">
                <option>NOM</option>
                <option>VERBE</option>
                <option>ADJECTIF</option>
                <option>INTERJECTION</option>
                <option>ARGOT_SYSTEME</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Définition & Étymologie</label>
            <textarea 
              required
              className="bg-transparent border-b border-[#1e293b] py-6 text-lg font-medium text-slate-300 w-full focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-900 resize-none leading-relaxed" 
              placeholder="Décrivez le concept avec une précision académique..." 
              rows={4}
            ></textarea>
          </div>

          <div className="pt-10">
            <button 
              type="submit" 
              disabled={submitted}
              className="group relative inline-flex items-center justify-center px-12 py-5 bg-blue-600 text-white overflow-hidden transition-all hover:bg-blue-500 font-bold uppercase tracking-[0.2em] text-xs shadow-blue-900/20 shadow-xl"
            >
              {submitted ? (
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} /> SOUMIS À L'INDEX
                </div>
              ) : "Compiler l'entrée"}
            </button>
          </div>
        </form>
      </section>

      <aside className="lg:col-span-4">
        <div className="bg-[#0a0a0a] border border-[#1e293b] p-10 sticky top-32 space-y-12 rounded-sm shadow-2xl">
          <div className="flex items-center gap-4 text-blue-500">
            <Info size={16} />
            <h2 className="text-sm font-bold uppercase tracking-widest">Directives de Protocole</h2>
          </div>
          <div className="space-y-10">
            <div className="space-y-4">
              <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] font-bold">01. Neutralité</p>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">Évitez tout jugement de valeur. L'archive doit rester une ressource objective sur les mutations linguistiques.</p>
            </div>
            <div className="w-full h-px bg-[#1e293b]/50"></div>
            <div className="space-y-4">
              <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] font-bold">02. Contextualisation</p>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">Fournissez des exemples d'utilisation réels pour ancrer le terme dans son environnement digital.</p>
            </div>
            <div className="w-full h-px bg-[#1e293b]/50"></div>
            <div className="space-y-4">
              <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] font-bold">03. Vérification</p>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">Chaque contribution est soumise à une revue par les administrateurs pour garantir l'intégrité du Lexique.</p>
            </div>
          </div>
        </div>
      </aside>
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[#050505] font-inter selection:bg-blue-500/20 selection:text-blue-400">
      <div className="scanner-line"></div>
      <Navbar />
      
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/trends" element={<TrendsPage />} />
          <Route path="/contribute" element={<ContributePage />} />
          <Route path="/word/:id" element={<DefinitionPage />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </div>
  );
}
