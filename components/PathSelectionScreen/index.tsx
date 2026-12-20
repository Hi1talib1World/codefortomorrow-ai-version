import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { ProgrammingPath } from '../../types';
import { PATHS } from '../../constants';
import Mascot from '../Mascot';
import { Star, Users, ArrowRight, Lock, BookOpen, Bot } from 'lucide-react';

interface PathSelectionScreenProps {
  onPathSelected: (pathId: ProgrammingPath['id']) => void;
}

const getEnrolledCount = (pathId: string) => {
  const counts: Record<string, number> = {
    python: 284,
    javascript: 256,
    block_coding: 210,
    web_dev: 195,
    sql: 148,
    typescript: 115,
    java: 98,
    'c++': 85,
    c_sharp: 72,
    rust: 64,
    go: 58,
    swift: 42,
    kotlin: 36,
    lua: 24,
    dart: 18,
  };
  const count = counts[pathId] || (Math.abs(pathId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % 80 + 15);
  return count.toLocaleString();
};

const PATH_GRADIENTS: Record<string, { bg: string; glow: string }> = {
  ai_engineering: {
    bg: 'from-rose-100 via-red-50 to-amber-50 dark:from-rose-950/60 dark:via-[#292A2D] dark:to-amber-950/40',
    glow: 'from-rose-400/35 to-amber-300/25',
  },
  block_coding: {
    bg: 'from-sky-100 via-blue-50 to-indigo-50 dark:from-sky-950/60 dark:via-[#292A2D] dark:to-indigo-950/45',
    glow: 'from-sky-400/35 to-indigo-400/25',
  },
  python: {
    bg: 'from-blue-100 via-sky-50 to-amber-50 dark:from-blue-950/60 dark:via-[#292A2D] dark:to-amber-950/40',
    glow: 'from-blue-400/30 to-amber-400/30',
  },
  javascript: {
    bg: 'from-yellow-100 via-amber-50 to-orange-50 dark:from-yellow-900/45 dark:via-[#292A2D] dark:to-orange-950/40',
    glow: 'from-yellow-400/40 to-orange-300/25',
  },
  lua: {
    bg: 'from-indigo-100 via-blue-50 to-violet-50 dark:from-indigo-950/65 dark:via-[#292A2D] dark:to-violet-950/45',
    glow: 'from-indigo-400/35 to-blue-400/25',
  },
  web_dev: {
    bg: 'from-orange-100 via-rose-50 to-amber-50 dark:from-orange-950/60 dark:via-[#292A2D] dark:to-amber-950/40',
    glow: 'from-orange-400/35 to-rose-400/25',
  },
  'c++': {
    bg: 'from-blue-100 via-indigo-50 to-sky-50 dark:from-blue-950/60 dark:via-[#292A2D] dark:to-indigo-950/45',
    glow: 'from-blue-500/30 to-indigo-400/25',
  },
  c_sharp: {
    bg: 'from-purple-100 via-violet-50 to-indigo-50 dark:from-purple-950/60 dark:via-[#292A2D] dark:to-indigo-950/45',
    glow: 'from-purple-400/35 to-indigo-400/25',
  },
  java: {
    bg: 'from-orange-100 via-amber-50 to-red-50 dark:from-orange-950/60 dark:via-[#292A2D] dark:to-red-950/40',
    glow: 'from-orange-400/35 to-red-400/25',
  },
  kotlin: {
    bg: 'from-violet-100 via-purple-50 to-orange-50 dark:from-violet-950/60 dark:via-[#292A2D] dark:to-orange-950/40',
    glow: 'from-purple-400/35 to-orange-300/25',
  },
  swift: {
    bg: 'from-orange-100 via-red-50 to-pink-50 dark:from-orange-950/60 dark:via-[#292A2D] dark:to-pink-950/40',
    glow: 'from-orange-400/35 to-rose-400/25',
  },
  go: {
    bg: 'from-cyan-100 via-sky-50 to-teal-50 dark:from-cyan-950/60 dark:via-[#292A2D] dark:to-teal-950/40',
    glow: 'from-cyan-400/35 to-teal-300/25',
  },
  rust: {
    bg: 'from-amber-100 via-orange-50 to-stone-100 dark:from-amber-950/60 dark:via-[#292A2D] dark:to-stone-900/50',
    glow: 'from-orange-500/30 to-amber-400/20',
  },
  php: {
    bg: 'from-indigo-100 via-violet-50 to-slate-100 dark:from-indigo-950/60 dark:via-[#292A2D] dark:to-slate-900/50',
    glow: 'from-indigo-400/30 to-violet-400/25',
  },
  ruby: {
    bg: 'from-red-100 via-rose-50 to-pink-50 dark:from-red-950/60 dark:via-[#292A2D] dark:to-pink-950/40',
    glow: 'from-red-400/35 to-pink-400/25',
  },
  typescript: {
    bg: 'from-blue-100 via-sky-50 to-indigo-50 dark:from-blue-950/65 dark:via-[#292A2D] dark:to-sky-950/45',
    glow: 'from-blue-500/35 to-sky-400/25',
  },
  sql: {
    bg: 'from-teal-100 via-cyan-50 to-sky-50 dark:from-teal-950/60 dark:via-[#292A2D] dark:to-cyan-950/40',
    glow: 'from-teal-400/35 to-cyan-400/25',
  },
  r: {
    bg: 'from-sky-100 via-indigo-50 to-slate-50 dark:from-sky-950/60 dark:via-[#292A2D] dark:to-indigo-950/40',
    glow: 'from-sky-400/30 to-indigo-400/25',
  },
  dart: {
    bg: 'from-cyan-100 via-blue-50 to-teal-50 dark:from-cyan-950/60 dark:via-[#292A2D] dark:to-blue-950/40',
    glow: 'from-cyan-400/35 to-blue-400/25',
  },
  math: {
    bg: 'from-emerald-100 via-teal-50 to-cyan-50 dark:from-emerald-950/60 dark:via-[#292A2D] dark:to-teal-950/40',
    glow: 'from-emerald-400/35 to-teal-400/25',
  },
  shell: {
    bg: 'from-slate-200 via-emerald-50 to-zinc-100 dark:from-slate-800/80 dark:via-[#292A2D] dark:to-emerald-950/40',
    glow: 'from-emerald-400/30 to-slate-400/20',
  },
  ai_ml: {
    bg: 'from-fuchsia-100 via-purple-50 to-cyan-50 dark:from-fuchsia-950/60 dark:via-[#292A2D] dark:to-cyan-950/40',
    glow: 'from-fuchsia-400/35 to-cyan-400/25',
  },
  cybersecurity: {
    bg: 'from-emerald-100 via-slate-50 to-cyan-50 dark:from-emerald-950/65 dark:via-[#292A2D] dark:to-slate-900/60',
    glow: 'from-emerald-400/35 to-cyan-400/25',
  },
  assembly: {
    bg: 'from-zinc-200 via-slate-100 to-amber-50 dark:from-zinc-800/80 dark:via-[#292A2D] dark:to-amber-950/35',
    glow: 'from-amber-400/25 to-slate-400/25',
  },
  default: {
    bg: 'from-slate-100 via-blue-50 to-indigo-50 dark:from-slate-800/80 dark:via-[#292A2D] dark:to-indigo-950/40',
    glow: 'from-blue-400/25 to-indigo-400/25',
  },
};

const PathSelectionScreen: React.FC<PathSelectionScreenProps> = ({ onPathSelected }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSelect = (pathId: ProgrammingPath['id']) => {
    onPathSelected(pathId);
    navigate(`/dashboard/learn/${pathId}`);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#202124] text-[#202124] dark:text-[#E8EAED] font-sans pb-28 pt-6 px-4 md:px-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Google Material 3 Header Banner */}
        <div className="bg-white dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] rounded-3xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(60,64,67,0.08)] relative overflow-hidden transition-all text-center flex flex-col items-center">
          <div className="w-20 h-20 mb-3 drop-shadow-sm hover:scale-105 transition-transform cursor-pointer">
            <Mascot />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-blue-500/20 text-[#1A73E8] dark:text-[#8AB4F8] text-xs font-semibold mb-3">
            <Bot className="w-3.5 h-3.5 text-[#1A73E8] dark:text-[#8AB4F8]" />
            <span>Google Material 3 Learning Academy</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202124] dark:text-white tracking-tight mb-2">
            {t('choose_your_path')}
          </h1>

          <p className="text-[#5F6368] dark:text-[#9AA0A6] text-xs sm:text-sm max-w-2xl font-normal leading-relaxed">
            Select a path to begin your coding adventure! Each path offers interactive lessons, fun games, and customized rewards.
          </p>
        </div>

        {/* Path Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {PATHS.map((path, idx) => {
            const gradient = PATH_GRADIENTS[path.id] || PATH_GRADIENTS.default;
            return (
              <button
                key={path.id}
                onClick={() => handleSelect(path.id)}
                disabled={!path.isAvailable}
                className={`group relative overflow-hidden bg-gradient-to-br ${gradient.bg} border border-[#E8EAED] dark:border-[#3C4043] hover:border-[#1A73E8]/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 shadow-[0_1px_2px_rgba(60,64,67,0.06)] hover:shadow-[0_8px_20px_rgba(60,64,67,0.14)] text-left cursor-pointer ${
                  !path.isAvailable ? 'opacity-60 cursor-not-allowed grayscale' : ''
                }`}
              >
                {/* Ambient glow orb & subtle dot texture */}
                <div className={`absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gradient-to-br ${gradient.glow} blur-2xl opacity-70 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 pointer-events-none`}></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/40 dark:bg-white/5 blur-2xl pointer-events-none"></div>
                <div className="absolute inset-0 opacity-[0.12] dark:opacity-[0.08] bg-[radial-gradient(#0f172a_1px,transparent_1px)] dark:bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

                {/* Header: Path Index Tag & Tech Icon */}
                <div className="relative z-10 flex justify-between items-start w-full mb-4">
                  {!path.isAvailable ? (
                    <span className="text-[11px] font-medium px-3 py-0.5 rounded-full bg-[#F1F3F4] dark:bg-[#3C4043] text-[#5F6368] dark:text-[#9AA0A6] border border-[#E8EAED] dark:border-[#5F6368] uppercase tracking-wider flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Locked
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-[#202124]/80 backdrop-blur-sm text-[#1A73E8] dark:text-[#8AB4F8] border border-[#1A73E8]/20">
                      PATH #{idx + 1}
                    </span>
                  )}
                  
                  <div className="w-12 h-12 rounded-2xl bg-white/95 dark:bg-[#202124]/90 backdrop-blur-sm border border-white/80 dark:border-[#3C4043] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    {path.icon.startsWith('http') || path.icon.startsWith('/') ? (
                      <img 
                        src={path.icon} 
                        alt="" 
                        className="w-7 h-7 object-contain" 
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="text-2xl select-none">{path.icon}</span>
                    )}
                  </div>
                </div>

                {/* Body: Title & Description */}
                <div className="relative z-10 space-y-2 my-2">
                  <h2 className="text-xl font-bold tracking-tight leading-snug text-[#202124] dark:text-white group-hover:text-[#1A73E8] dark:group-hover:text-[#8AB4F8] transition-colors">
                    {t(path.titleKey as any)}
                  </h2>
                  <p className="text-xs font-normal leading-relaxed text-[#5F6368] dark:text-[#9AA0A6] line-clamp-3">
                    {t(path.descriptionKey as any)}
                  </p>
                </div>

                {/* Footer: Enrollment Counter & Action Button */}
                <div className="relative z-10 pt-4 mt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
                  {path.isAvailable ? (
                    <>
                      <div className="bg-white/75 dark:bg-[#202124]/70 backdrop-blur-sm border border-[#34A853]/30 px-3 py-1 rounded-full text-[11px] font-medium text-[#137333] dark:text-[#81C995] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        <span>{getEnrolledCount(path.id)} enrolled</span>
                      </div>

                      <div className="w-7 h-7 rounded-full bg-white/85 dark:bg-[#202124]/80 text-[#1A73E8] dark:text-[#8AB4F8] flex items-center justify-center shadow-sm group-hover:translate-x-0.5 transition-transform">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </>
                  ) : (
                    <span className="text-[11px] font-medium text-[#5F6368] dark:text-[#9AA0A6] bg-[#F1F3F4] dark:bg-[#3C4043] px-3 py-1 rounded-full border border-[#E8EAED] dark:border-[#5F6368]">
                      Coming Soon
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default PathSelectionScreen;
