import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Solution } from '../data/solutions';
import { ArrowUpRight, ChevronDown, ChevronUp, Github, Code, CheckCircle, Flame, Server, Monitor } from 'lucide-react';
import PlaygroundSimulator from './PlaygroundSimulator';
import TitanVisualizer from './TitanVisualizer';

interface SolutionCardProps {
  solution: Solution;
  isInitiallyExpanded?: boolean;
  isDarkMode?: boolean;
  key?: any;
}

export default function SolutionCard({ solution, isInitiallyExpanded = false, isDarkMode = true }: SolutionCardProps) {
  const [isExpanded, setIsExpanded] = useState(isInitiallyExpanded);

  // Pillar styles
  const getPillarStyles = (pillar: string) => {
    switch (pillar) {
      case 'Planning':
        return {
          bg: isDarkMode ? 'bg-blue-500/10 text-blue-300 border-blue-500/20' : 'bg-blue-50 text-blue-700 border-blue-200',
          accent: 'bg-blue-600',
          hoverBorder: isDarkMode ? 'hover:border-blue-500/40' : 'hover:border-blue-400 hover:shadow-md',
          glow: isDarkMode ? 'shadow-blue-950/20' : 'shadow-blue-100/10',
          gradient: 'from-blue-500 to-indigo-600'
        };
      case 'Measurement':
        return {
          bg: isDarkMode ? 'bg-red-500/10 text-red-300 border-red-500/20' : 'bg-red-50 text-red-700 border-red-200',
          accent: 'bg-red-600',
          hoverBorder: isDarkMode ? 'hover:border-red-500/40' : 'hover:border-red-400 hover:shadow-md',
          glow: isDarkMode ? 'shadow-red-950/20' : 'shadow-red-100/10',
          gradient: 'from-red-500 to-rose-600'
        };
      case 'Optimization':
        return {
          bg: isDarkMode ? 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20' : 'bg-amber-50 text-amber-800 border-amber-200',
          accent: 'bg-amber-500',
          hoverBorder: isDarkMode ? 'hover:border-amber-500/40' : 'hover:border-amber-400 hover:shadow-md',
          glow: isDarkMode ? 'shadow-amber-950/20' : 'shadow-amber-100/10',
          gradient: 'from-amber-500 to-yellow-600'
        };
      case 'Execution':
        return {
          bg: isDarkMode ? 'bg-green-500/10 text-green-300 border-green-500/20' : 'bg-green-50 text-green-700 border-green-200',
          accent: 'bg-green-600',
          hoverBorder: isDarkMode ? 'hover:border-green-500/40' : 'hover:border-green-400 hover:shadow-md',
          glow: isDarkMode ? 'shadow-green-950/20' : 'shadow-green-100/10',
          gradient: 'from-green-500 to-emerald-600'
        };
      default:
        return {
          bg: isDarkMode ? 'bg-slate-500/10 text-slate-300 border-slate-500/20' : 'bg-slate-150 text-slate-700 border-slate-200',
          accent: 'bg-slate-600',
          hoverBorder: isDarkMode ? 'hover:border-slate-500/40' : 'hover:border-slate-400 hover:shadow-md',
          glow: isDarkMode ? 'shadow-slate-950/20' : 'shadow-slate-100/10',
          gradient: 'from-slate-500 to-slate-600'
        };
    }
  };

  const styles = getPillarStyles(solution.pillar);

  return (
    <motion.div
      id={`solution-card-${solution.id}`}
      layout="position"
      transition={{ duration: 0.3 }}
      className={`border rounded-2xl transition-all duration-300 shadow-md ${styles.glow} ${
        isDarkMode 
          ? `bg-[#0D0D0E] ${isExpanded ? 'border-white/20 shadow-lg' : `border-white/10 ${styles.hoverBorder} hover:shadow-md`}`
          : `bg-white ${isExpanded ? 'border-slate-300 shadow-lg' : `border-slate-200 ${styles.hoverBorder} hover:shadow-md`}`
      } overflow-hidden`}
    >
      {/* Primary Card Top Row (Collapsed view trigger) */}
      <div
        id={`card-header-${solution.id}`}
        onClick={() => setIsExpanded(!isExpanded)}
        className={`p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none ${
          !isDarkMode && 'hover:bg-slate-50/50'
        }`}
      >
        <div className="flex-1">
          {/* Header Row */}
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${styles.bg}`}>
              {solution.pillar}
            </span>
            <div className="flex gap-1">
              {solution.platforms.slice(0, 2).map((p, i) => (
                <span key={i} className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                  isDarkMode 
                    ? 'bg-white/5 border-white/5 text-slate-400' 
                    : 'bg-slate-100 border-slate-200 text-slate-650'
                }`}>
                  {p}
                </span>
              ))}
              {solution.platforms.length > 2 && (
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                  isDarkMode ? 'bg-white/10 text-slate-400' : 'bg-slate-200 text-slate-700'
                }`}>
                  +{solution.platforms.length - 2}
                </span>
              )}
            </div>
          </div>

          <h3 className={`text-xl md:text-2xl font-black tracking-tight flex items-center gap-2 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            {solution.name}
            <span className={`text-sm font-normal hidden sm:inline ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              — {solution.subtitle}
            </span>
          </h3>
          <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{solution.fullName}</p>
        </div>

        {/* Impact Metrics Row in Header (scannable at high level) */}
        <div className={`flex items-center gap-6 md:gap-8 border-t md:border-t-0 pt-4 md:pt-0 ${
          isDarkMode ? 'border-white/10' : 'border-slate-100'
        }`}>
          <div className="flex items-center gap-4 sm:gap-6">
            {solution.impactMetrics.slice(0, 2).map((metric, idx) => (
              <div key={idx} className="text-left">
                <span className={`block text-xl sm:text-2xl font-extrabold tracking-tight leading-none ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {metric.value}
                </span>
                <span className={`text-[10px] font-bold whitespace-nowrap block mt-0.5 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <div className={`p-2 rounded-xl transition-colors ${
            isDarkMode 
              ? 'bg-white/5 text-slate-300 hover:bg-white/10' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}>
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>
      </div>

      {/* Expanded Details Section */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={`card-drawer-${solution.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className={`border-t ${
              isDarkMode 
                ? 'border-white/10 bg-[#0A0A0B]/50' 
                : 'border-slate-200 bg-slate-50/50'
            }`}
          >
            <div className="p-6 md:p-8 space-y-8">
              {/* Challenge vs Solution Segment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Challenge column */}
                <div className={`border rounded-xl p-5 relative overflow-hidden ${
                  isDarkMode 
                    ? 'bg-red-950/10 border-red-500/20' 
                    : 'bg-red-50/60 border-red-200 shadow-sm'
                }`}>
                  <div className={`absolute top-0 right-0 p-3 ${isDarkMode ? 'text-red-500/20' : 'text-red-400/25'}`}>
                    <Flame className="w-8 h-8" />
                  </div>
                  <h4 className={`text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5 ${
                    isDarkMode ? 'text-red-350' : 'text-red-700'
                  }`}>
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    The Challenge
                  </h4>
                  <p className={`text-sm leading-relaxed font-normal ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {solution.challenge}
                  </p>
                </div>

                {/* AI Solution column */}
                <div className={`border rounded-xl p-5 relative overflow-hidden ${
                  isDarkMode 
                    ? 'bg-emerald-950/10 border-emerald-500/20' 
                    : 'bg-emerald-50/60 border-emerald-200 shadow-sm'
                }`}>
                  <div className={`absolute top-0 right-0 p-3 ${isDarkMode ? 'text-emerald-500/20' : 'text-emerald-400/25'}`}>
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className={`text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5 ${
                    isDarkMode ? 'text-emerald-350' : 'text-emerald-700'
                  }`}>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    The AI Solution
                  </h4>
                  <p className={`text-sm leading-relaxed font-normal ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {solution.solution}
                  </p>
                </div>
              </div>

              {/* Massive Impact Typography Grid */}
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-widest mb-3 block ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  Core Business Impact & Efficiency metrics
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {solution.impactMetrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className={`border p-5 rounded-xl flex flex-col justify-between shadow-sm ${
                        isDarkMode 
                          ? 'bg-white/5 border-white/10' 
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div>
                        <span className={`block text-3xl font-black tracking-tight ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {metric.value}
                        </span>
                        <span className={`block text-sm font-bold mt-1 ${
                          isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}>
                          {metric.label}
                        </span>
                      </div>
                      {metric.subtext && (
                        <span className={`block text-xs mt-2 font-medium ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                          {metric.subtext}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom Interactive Component Inclusions */}
              {solution.id === 'titan' ? (
                <TitanVisualizer />
              ) : (
                <PlaygroundSimulator toolId={solution.id} />
              )}

              {/* Technical Blueprint: Prerequisites & Inputs */}
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6 ${
                isDarkMode ? 'border-white/10' : 'border-slate-200'
              }`}>
                <div>
                  <h5 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    <Server className={`w-4 h-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                    Technical Prerequisites & Scopes
                  </h5>
                  <ul className={`space-y-2 text-xs ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {solution.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 ${isDarkMode ? 'bg-slate-500' : 'bg-slate-450'}`} />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    <Monitor className={`w-4 h-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                    Target Platforms & Integrations
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {solution.platforms.map((platform, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                          isDarkMode
                            ? 'bg-white/5 border-white/10 text-slate-300'
                            : 'bg-slate-100/80 border-slate-200 text-slate-700'
                        }`}
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  {/* Call-to-action details */}
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={solution.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer shadow-sm uppercase tracking-wider ${
                        isDarkMode
                          ? 'bg-white/10 hover:bg-white/20 border border-white/10 text-white animate-pulse'
                          : 'bg-[#4285F4] hover:bg-[#357ae8] border border-[#357ae8] text-white hover:scale-[1.01]'
                      }`}
                    >
                      <Github className="w-4 h-4" />
                      Deploy GitHub Repository
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
