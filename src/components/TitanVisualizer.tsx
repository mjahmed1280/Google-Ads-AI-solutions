import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, BarChart3, HelpCircle, Users2, ShoppingBag } from 'lucide-react';

export default function TitanVisualizer() {
  const [activeSegment, setActiveSegment] = useState<'pmax' | 'search' | 'overlap' | null>(null);
  const [activeUseCase, setActiveUseCase] = useState<1 | 2>(1);

  // Use Case 2 table data
  const tableData = [
    { cohort: 'VAC only', rate: '0.09%', value: '$171.22', repeat: '1.57', highlight: false },
    { cohort: 'PMax only', rate: '0.15%', value: '$152.40', repeat: '1.40', highlight: false },
    { cohort: 'Overlap (Both)', rate: '1.29%', value: '$202.81', repeat: '1.88', highlight: true },
    { cohort: 'VAC 1st Touch', rate: '—', value: '$246.68', repeat: '2.32', highlight: true }
  ];

  return (
    <div id="titan-visualizer-container" className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 mt-6">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
        <div>
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20">
              <BarChart3 className="w-5 h-5" />
            </span>
            Titan Interactive Impact Case Studies
          </h4>
          <p className="text-sm text-slate-400">Select a study to explore campaign synergy metrics</p>
        </div>

        <div className="flex bg-white/5 border border-white/10 p-1 rounded-xl self-start sm:self-auto">
          <button
            id="tab-usecase-1"
            onClick={() => setActiveUseCase(1)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeUseCase === 1
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            PMax + Search (Venn)
          </button>
          <button
            id="tab-usecase-2"
            onClick={() => setActiveUseCase(2)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeUseCase === 2
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            VAC + PMax (Table)
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeUseCase === 1 ? (
          <motion.div
            key="usecase-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Col: Interactive 3-Circle Venn Diagram */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                Interactive Audience Reach Diagram (Click / Hover)
              </span>

              <div className="relative w-full max-w-md aspect-[4/3] flex items-center justify-center">
                <svg viewBox="0 0 450 320" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="pmax-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4285F4" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#1a73e8" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="search-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#34A853" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#1e8e3e" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="video-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EA4335" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#d93025" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="synergy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F9BC05" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#ea8400" stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  {/* PMax Circle (Left-Top) */}
                  <g
                    className="cursor-pointer group"
                    onMouseEnter={() => setActiveSegment('pmax')}
                    onMouseLeave={() => setActiveSegment(null)}
                    onClick={() => setActiveSegment('pmax')}
                  >
                    <circle
                      cx="165"
                      cy="125"
                      r="80"
                      fill="url(#pmax-grad)"
                      className={`transition-all duration-300 ${
                        activeSegment === 'pmax' ? 'stroke-blue-400 stroke-[3px] scale-[1.02] origin-center' : 'stroke-transparent'
                      }`}
                    />
                    <text
                      x="115"
                      y="110"
                      fill="#ffffff"
                      fontWeight="700"
                      fontSize="12"
                      className="pointer-events-none drop-shadow font-sans"
                    >
                      PMax
                    </text>
                    <text
                      x="115"
                      y="132"
                      fill="#ffffff"
                      fontWeight="800"
                      fontSize="18"
                      className="pointer-events-none drop-shadow"
                    >
                      45%
                    </text>
                  </g>

                  {/* Search Circle (Right-Top) */}
                  <g
                    className="cursor-pointer group"
                    onMouseEnter={() => setActiveSegment('search')}
                    onMouseLeave={() => setActiveSegment(null)}
                    onClick={() => setActiveSegment('search')}
                  >
                    <circle
                      cx="285"
                      cy="125"
                      r="80"
                      fill="url(#search-grad)"
                      className={`transition-all duration-300 ${
                        activeSegment === 'search' ? 'stroke-green-400 stroke-[3px] scale-[1.02] origin-center' : 'stroke-transparent'
                      }`}
                    />
                    <text
                      x="315"
                      y="110"
                      fill="#ffffff"
                      fontWeight="700"
                      fontSize="12"
                      className="pointer-events-none drop-shadow font-sans"
                    >
                      Search
                    </text>
                    <text
                      x="315"
                      y="132"
                      fill="#ffffff"
                      fontWeight="800"
                      fontSize="18"
                      className="pointer-events-none drop-shadow"
                    >
                      20%
                    </text>
                  </g>

                  {/* Video Circle (Bottom-Center) */}
                  <g
                    className="cursor-pointer group"
                    onMouseEnter={() => setActiveSegment('video')}
                    onMouseLeave={() => setActiveSegment(null)}
                    onClick={() => setActiveSegment('video')}
                  >
                    <circle
                      cx="225"
                      cy="205"
                      r="80"
                      fill="url(#video-grad)"
                      className={`transition-all duration-300 ${
                        activeSegment === 'video' ? 'stroke-red-400 stroke-[3px] scale-[1.02] origin-center' : 'stroke-transparent'
                      }`}
                    />
                    <text
                      x="225"
                      y="215"
                      fill="#ffffff"
                      fontWeight="700"
                      fontSize="12"
                      textAnchor="middle"
                      className="pointer-events-none drop-shadow font-sans"
                    >
                      Video / VAC
                    </text>
                    <text
                      x="225"
                      y="237"
                      fill="#ffffff"
                      fontWeight="800"
                      fontSize="18"
                      textAnchor="middle"
                      className="pointer-events-none drop-shadow"
                    >
                      15%
                    </text>
                  </g>

                  {/* Golden Synergy Core Circle (All Three Overlap) */}
                  <g
                    className="cursor-pointer group"
                    onMouseEnter={() => setActiveSegment('overlap')}
                    onMouseLeave={() => setActiveSegment(null)}
                    onClick={() => setActiveSegment('overlap')}
                  >
                    <circle
                      cx="225"
                      cy="148"
                      r="32"
                      fill="url(#synergy-grad)"
                      className={`transition-all duration-300 ${
                        activeSegment === 'overlap' ? 'stroke-yellow-300 stroke-[4px] scale-[1.05]' : 'stroke-amber-400/50 stroke-[1px]'
                      }`}
                    />
                    <text
                      x="225"
                      y="145"
                      fill="#ffffff"
                      fontWeight="800"
                      fontSize="9"
                      textAnchor="middle"
                      className="pointer-events-none drop-shadow font-sans tracking-wide uppercase"
                    >
                      Synergy
                    </text>
                    <text
                      x="225"
                      y="158"
                      fill="#ffffff"
                      fontWeight="900"
                      fontSize="11"
                      textAnchor="middle"
                      className="pointer-events-none drop-shadow"
                    >
                      Core
                    </text>
                  </g>
                </svg>

                {/* Float Card based on Hover Segment */}
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-[#0D0D0E] border border-white/10 text-white px-4 py-2 rounded-xl text-xs font-medium shadow-xl pointer-events-none text-center min-w-[240px]">
                  {activeSegment === 'pmax' && (
                    <span><strong>Performance Max:</strong> Automated, multi-channel reach across all formats.</span>
                  )}
                  {activeSegment === 'search' && (
                    <span><strong>Search Campaigns:</strong> Traditional captures of high-intent search terms.</span>
                  )}
                  {activeSegment === 'video' && (
                    <span><strong>Video Actions:</strong> Introduces and captures user attention visually on YouTube.</span>
                  )}
                  {activeSegment === 'overlap' && (
                    <span className="text-yellow-200">✨ <strong>Synergy Hub (All 3):</strong> Ultimate combo yields a 2.3x conversion lift!</span>
                  )}
                  {!activeSegment && (
                    <span>Hover over segments to reveal insights</span>
                  )}
                </div>
              </div>
            </div>

            {/* Right Col: Conversion Rate Lift Bar Chart */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">
                CONVERSION RATE SYNERGY LIFT
              </span>
              <h5 className="text-base font-bold text-white mb-4">
                Conversion Rates by Audience Touchpoint
              </h5>

              <div className="space-y-4">
                {/* Bar 1 */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-350 mb-1">
                    <span>Single Campaign Touch</span>
                    <span>1.1% CVR</span>
                  </div>
                  <div className="h-6 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '26.2%' }} // Scale relative to 4.2% being 100%
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-blue-300 rounded-full"
                    />
                  </div>
                </div>

                {/* Bar 2 */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-350 mb-1">
                    <span>Dual Campaign Overlap (Search + PMax)</span>
                    <span>2.8% CVR</span>
                  </div>
                  <div className="h-6 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '66.7%' }}
                      transition={{ duration: 1, delay: 0.1, ease: 'easeOut' }}
                      className="h-full bg-blue-500 rounded-full"
                    />
                  </div>
                </div>

                {/* Bar 3 */}
                <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
                  <div className="flex justify-between text-xs font-bold text-amber-300 mb-1">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                      Triple Campaign Synergy (Search + PMax + Video)
                    </span>
                    <span>4.2% CVR</span>
                  </div>
                  <div className="h-6 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                      className="h-full bg-amber-500 rounded-full"
                    />
                  </div>
                  <p className="text-[11px] text-amber-200 font-medium mt-1.5 leading-relaxed">
                    💡 <strong>2.3x higher conversion rate</strong> when users are reached across Search, PMax, and Video networks simultaneously compared to traditional single-channel campaigns.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="usecase-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div>
              <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                When a user first touches a brand via **Video Action Campaigns (VAC)** or **DemandGen**, their subsequent willingness to convert, average order value, and repeat rate are significantly higher when combined with Search/PMax.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10 shadow-sm">
              <table className="w-full text-left border-collapse text-sm bg-[#0D0D0E]/50">
                <thead>
                  <tr className="bg-white/5 text-slate-300 border-b border-white/10 font-semibold">
                    <th className="p-4">Cohort / Touchpoint</th>
                    <th className="p-4">User Conversion Rate</th>
                    <th className="p-4">Value per User</th>
                    <th className="p-4">Repeat Rate</th>
                    <th className="p-4">Business Value Lift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {tableData.map((row, idx) => (
                    <tr
                      key={idx}
                      className={`transition-colors ${
                        row.highlight
                          ? 'bg-amber-950/20 hover:bg-amber-950/35 font-medium text-amber-200'
                          : 'hover:bg-white/5 text-slate-300'
                      }`}
                    >
                      <td className="p-4 flex items-center gap-2">
                        {row.highlight ? (
                          <span className="p-1 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            {idx === 3 ? <Sparkles className="w-3.5 h-3.5" /> : <Users2 className="w-3.5 h-3.5" />}
                          </span>
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-white/10" />
                        )}
                        {row.cohort}
                      </td>
                      <td className="p-4 font-mono text-xs">{row.rate}</td>
                      <td className="p-4 font-mono font-semibold text-white">{row.value}</td>
                      <td className="p-4 font-mono text-xs">{row.repeat}</td>
                      <td className="p-4 text-xs font-semibold">
                        {idx === 0 && <span className="text-slate-450">Baseline VAC</span>}
                        {idx === 1 && <span className="text-slate-450">Baseline PMax</span>}
                        {idx === 2 && <span className="text-emerald-400 font-bold">🚀 Huge 1.29% Rate Lift</span>}
                        {idx === 3 && <span className="text-emerald-300 font-bold">💎 Peak $246.68 / user</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex items-start gap-3">
              <span className="text-xl">💡</span>
              <div>
                <h6 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-0.5">
                  Strategic Recommendation
                </h6>
                <p className="text-xs text-amber-200 leading-relaxed">
                  Run Video Action / Demand Gen as **First Touch** capture. Users touched first by VAC generate a <strong>2.32x repeat rate</strong> and an impressive <strong>$246.68 value per user</strong>, which is 61% higher than PMax alone ($152.40).
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
