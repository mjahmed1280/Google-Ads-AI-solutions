import { useState, useMemo } from 'react';
import { SOLUTIONS } from './data/solutions';
import SolutionCard from './components/SolutionCard';
import { Search, Filter, HelpCircle, RefreshCw, Layers, Sparkles, SlidersHorizontal, Info, GitBranch, Terminal, Sun, Moon, LayoutGrid, Check, ExternalLink, ChevronLeft, ChevronRight, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleSelectPillar = (pillar: string | null) => {
    setSelectedPillar(pillar);
    setSearchQuery('');
    setSelectedPlatform(null);
  };

  // Extract all platforms for quick filters
  const platformsList = useMemo(() => {
    const set = new Set<string>();
    SOLUTIONS.forEach(s => {
      s.platforms.forEach(p => set.add(p));
    });
    return Array.from(set).sort();
  }, []);

  // Filter solutions dynamically
  const filteredSolutions = useMemo(() => {
    return SOLUTIONS.filter(s => {
      // 1. Search Query Match
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.challenge.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.solution.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.platforms.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Pillar Match
      const matchesPillar = selectedPillar ? s.pillar === selectedPillar : true;

      // 3. Platform Match
      const matchesPlatform = selectedPlatform ? s.platforms.includes(selectedPlatform) : true;

      return matchesSearch && matchesPillar && matchesPlatform;
    });
  }, [searchQuery, selectedPillar, selectedPlatform]);

  // Statistics for pillars
  const pillarStats = useMemo(() => {
    const stats: Record<string, { count: number; desc: string; color: string; bg: string; hover: string; border: string; activeBorder: string; iconColor: string }> = {
      Planning: {
        count: SOLUTIONS.filter(s => s.pillar === 'Planning').length,
        desc: 'Market intelligence, trending search queries, and strategic audience campaign planning.',
        color: isDarkMode ? 'text-blue-400' : 'text-blue-600',
        bg: isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50/80',
        hover: isDarkMode ? 'hover:bg-blue-500/20 hover:border-blue-500/30' : 'hover:bg-blue-100/50 hover:border-blue-300 hover:shadow-md hover:shadow-blue-500/5',
        border: isDarkMode ? 'border-white/10' : 'border-blue-100',
        activeBorder: isDarkMode ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-500/15' : 'border-blue-500 ring-2 ring-blue-500/10 bg-blue-50',
        iconColor: isDarkMode ? 'text-blue-400' : 'text-blue-600'
      },
      Measurement: {
        count: SOLUTIONS.filter(s => s.pillar === 'Measurement').length,
        desc: 'Synergy reporting, incremental lift analytics, and multi-channel overlap measurement.',
        color: isDarkMode ? 'text-red-400' : 'text-red-600',
        bg: isDarkMode ? 'bg-red-500/10' : 'bg-red-50/80',
        hover: isDarkMode ? 'hover:bg-red-500/20 hover:border-red-500/30' : 'hover:bg-red-100/50 hover:border-red-300 hover:shadow-md hover:shadow-red-500/5',
        border: isDarkMode ? 'border-white/10' : 'border-red-100',
        activeBorder: isDarkMode ? 'border-red-500 ring-2 ring-red-500/20 bg-red-500/15' : 'border-red-500 ring-2 ring-red-500/10 bg-red-50',
        iconColor: isDarkMode ? 'text-red-400' : 'text-red-600'
      },
      Optimization: {
        count: SOLUTIONS.filter(s => s.pillar === 'Optimization').length,
        desc: 'Shopping feed restructuring, creative compliance diagnostics, and Colab automations.',
        color: isDarkMode ? 'text-yellow-400' : 'text-amber-600',
        bg: isDarkMode ? 'bg-yellow-500/10' : 'bg-amber-50/80',
        hover: isDarkMode ? 'hover:bg-yellow-500/20 hover:border-yellow-500/30' : 'hover:bg-amber-100/50 hover:border-amber-300 hover:shadow-md hover:shadow-amber-500/5',
        border: isDarkMode ? 'border-white/10' : 'border-amber-100',
        activeBorder: isDarkMode ? 'border-yellow-500 ring-2 ring-yellow-500/20 bg-yellow-500/15' : 'border-amber-500 ring-2 ring-amber-500/10 bg-amber-50',
        iconColor: isDarkMode ? 'text-yellow-400' : 'text-amber-500'
      },
      Execution: {
        count: SOLUTIONS.filter(s => s.pillar === 'Execution').length,
        desc: 'Automated high-CTR ad descriptions, responsive search copy, and bulk creative assets.',
        color: isDarkMode ? 'text-green-400' : 'text-green-600',
        bg: isDarkMode ? 'bg-green-500/10' : 'bg-green-50/80',
        hover: isDarkMode ? 'hover:bg-green-500/20 hover:border-green-500/30' : 'hover:bg-green-100/50 hover:border-green-300 hover:shadow-md hover:shadow-green-500/5',
        border: isDarkMode ? 'border-white/10' : 'border-green-100',
        activeBorder: isDarkMode ? 'border-green-500 ring-2 ring-green-500/20 bg-green-500/15' : 'border-green-500 ring-2 ring-green-500/10 bg-green-50',
        iconColor: isDarkMode ? 'text-green-400' : 'text-green-600'
      }
    };
    return stats;
  }, [isDarkMode]);

  // Dynamic Header content based on selected pillar
  const headerContent = useMemo(() => {
    if (!selectedPillar) {
      return {
        title: 'Google Ads AI Solutions Hub',
        subtitle: 'Google Marketing Solutions',
        description: 'A visual guide for automated AI tools built to maximize campaign performance, feed accuracy, and asset diversity.',
        showPillarsList: true,
      };
    }

    switch (selectedPillar) {
      case 'Planning':
        return {
          title: 'Planning & Strategic Intelligence',
          subtitle: 'Solution Pillar: Planning',
          description: 'Market intelligence, broad match query trends analysis, and strategic campaign planning templates powered by Google AI.',
          showPillarsList: false,
        };
      case 'Measurement':
        return {
          title: 'Measurement & Lift Analytics',
          subtitle: 'Solution Pillar: Measurement',
          description: 'Attribution modeling, cross-campaign conversion overlap metrics, and statistical incrementality reporting frameworks.',
          showPillarsList: false,
        };
      case 'Optimization':
        return {
          title: 'Feed Optimization & Diagnostics',
          subtitle: 'Solution Pillar: Optimization',
          description: 'Automated shopping feed restructuring, compliance validation, and Merchant Center diagnostics templates.',
          showPillarsList: false,
        };
      case 'Execution':
        return {
          title: 'Creative Execution & Copy Generation',
          subtitle: 'Solution Pillar: Execution',
          description: 'Large-scale ad descriptions, high-CTR headlines, and creative assets copy engines using Vertex AI API integrations.',
          showPillarsList: false,
        };
      default:
        return {
          title: 'Google Ads AI Solutions Hub',
          subtitle: 'Google Marketing Solutions',
          description: 'An interactive visual blueprint of open-source artificial intelligence templates and automated frameworks engineered to maximize campaign performance, feed accuracy, and asset diversity.',
          showPillarsList: true,
        };
    }
  }, [selectedPillar]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedPillar(null);
    setSelectedPlatform(null);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased selection:bg-blue-500 selection:text-white transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0A0B] text-slate-200' : 'bg-[#F4F5F7] text-slate-800'
    }`}>
      
      {/* Top Banner Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853]" />

      <div className="flex flex-col md:flex-row flex-1">
        
        {/* Left Side Menu */}
        <aside className={`w-full transition-all duration-300 shrink-0 flex flex-col justify-between border-b md:border-b-0 md:border-r z-10 ${
          isSidebarCollapsed ? 'md:w-20 p-4' : 'md:w-72 p-6'
        } ${
          isDarkMode 
            ? 'bg-[#0D0D0E] border-white/10' 
            : 'bg-white border-slate-200 shadow-sm'
        } md:h-screen md:sticky md:top-0`}>
          <div className="space-y-8">
            {/* Header: Google Ads Logo and Hub Name + Collapse Button */}
            <div className={`flex items-center ${isSidebarCollapsed ? 'flex-col gap-4' : 'justify-between gap-3'}`}>
              <div className="flex items-center gap-2.5">
                {/* Custom SVG Google Ads Logo */}
                <svg className="w-8 h-8 shrink-0" viewBox="0 0 256 230" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.888 166.405 L90.88 20.9 C101.676 27.256 156.116 57.384 164.908 63.114 L79.916 208.627 C70.621 220.907 -5.888 185.04 5.888 166.396 Z" fill="#FBBC04" />
                  <path d="M250.084 166.402 L165.092 20.906 C153.21 1.132 127.619 -6.054 106.601 5.625 C85.582 17.304 79.182 42.462 91.064 63.119 L176.056 208.633 C187.938 228.398 213.529 235.584 234.548 223.905 C254.648 212.226 261.966 186.176 250.084 166.419 Z" fill="#4285F4" />
                  <ellipse cx="42.664" cy="187.924" rx="42.664" ry="41.604" fill="#34A853" />
                </svg>
                {!isSidebarCollapsed && (
                  <div>
                    <span className={`text-[10px] font-black uppercase tracking-wider block ${isDarkMode ? 'text-[#4285F4]' : 'text-blue-600'}`}>
                      Google Ads AI
                    </span>
                    <span className={`text-base font-bold tracking-tight block ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Solutions Hub
                    </span>
                  </div>
                )}
              </div>

              {/* Collapse/Expand Toggle Button */}
              <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isDarkMode 
                    ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10' 
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 shadow-xs'
                }`}
                title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
            </div>

            {/* Sidebar Divider */}
            <div className={`border-b ${isDarkMode ? 'border-white/10' : 'border-slate-100'}`} />

            {/* Navigation Options - Planning, Measurement, Optimization, Execution */}
            <div className="space-y-2">
              {!isSidebarCollapsed && (
                <span className={`text-[10px] font-bold uppercase tracking-widest block px-3 mb-3 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Solution Pillars
                </span>
              )}

              {/* All Option */}
              <button
                onClick={() => handleSelectPillar(null)}
                className={`w-full flex items-center transition-all duration-200 border text-left ${
                  isSidebarCollapsed ? 'justify-center p-2.5 rounded-full' : 'justify-between px-4 py-3 rounded-xl'
                } ${
                  selectedPillar === null
                    ? isDarkMode
                      ? 'bg-white/10 text-white border-white/10 shadow-md'
                      : 'bg-blue-50 text-blue-700 border-blue-200 shadow-xs font-bold'
                    : isDarkMode
                      ? 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-transparent'
                }`}
                title={isSidebarCollapsed ? "All Pillars" : undefined}
              >
                <span className="flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-[#4285F4]" />
                  {!isSidebarCollapsed && <span className="text-xs font-bold">All Pillars</span>}
                </span>
                {!isSidebarCollapsed && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    selectedPillar === null
                      ? isDarkMode ? 'bg-blue-500/20 text-[#4285F4]' : 'bg-blue-100 text-blue-700'
                      : 'bg-slate-500/10 text-slate-450'
                  }`}>
                    {SOLUTIONS.length}
                  </span>
                )}
              </button>

              {/* Planning (Blue) */}
              <button
                onClick={() => handleSelectPillar('Planning')}
                className={`w-full flex items-center transition-all duration-200 border text-left ${
                  isSidebarCollapsed ? 'justify-center p-2.5 rounded-full' : 'justify-between px-4 py-3 rounded-xl'
                } ${
                  selectedPillar === 'Planning'
                    ? isDarkMode
                      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-md'
                      : 'bg-blue-50 text-blue-700 border-blue-200 shadow-xs font-bold'
                    : isDarkMode
                      ? 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-transparent'
                }`}
                title={isSidebarCollapsed ? "Planning" : undefined}
              >
                <span className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full bg-[#4285F4] ${selectedPillar === 'Planning' ? 'ring-4 ring-blue-500/20' : ''}`} />
                  {!isSidebarCollapsed && <span className="text-xs font-bold">Planning</span>}
                </span>
                {!isSidebarCollapsed && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    selectedPillar === 'Planning'
                      ? isDarkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'
                      : 'bg-slate-500/10 text-slate-450'
                  }`}>
                    {SOLUTIONS.filter(s => s.pillar === 'Planning').length}
                  </span>
                )}
              </button>

              {/* Measurement (Red) */}
              <button
                onClick={() => handleSelectPillar('Measurement')}
                className={`w-full flex items-center transition-all duration-200 border text-left ${
                  isSidebarCollapsed ? 'justify-center p-2.5 rounded-full' : 'justify-between px-4 py-3 rounded-xl'
                } ${
                  selectedPillar === 'Measurement'
                    ? isDarkMode
                      ? 'bg-red-500/10 text-red-400 border-red-500/20 shadow-md'
                      : 'bg-red-50 text-red-700 border-red-200 shadow-xs font-bold'
                    : isDarkMode
                      ? 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-transparent'
                }`}
                title={isSidebarCollapsed ? "Measurement" : undefined}
              >
                <span className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full bg-[#EA4335] ${selectedPillar === 'Measurement' ? 'ring-4 ring-red-500/20' : ''}`} />
                  {!isSidebarCollapsed && <span className="text-xs font-bold">Measurement</span>}
                </span>
                {!isSidebarCollapsed && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    selectedPillar === 'Measurement'
                      ? isDarkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-700'
                      : 'bg-slate-500/10 text-slate-450'
                  }`}>
                    {SOLUTIONS.filter(s => s.pillar === 'Measurement').length}
                  </span>
                )}
              </button>

              {/* Optimization (Yellow) */}
              <button
                onClick={() => handleSelectPillar('Optimization')}
                className={`w-full flex items-center transition-all duration-200 border text-left ${
                  isSidebarCollapsed ? 'justify-center p-2.5 rounded-full' : 'justify-between px-4 py-3 rounded-xl'
                } ${
                  selectedPillar === 'Optimization'
                    ? isDarkMode
                      ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20 shadow-md'
                      : 'bg-amber-50 text-amber-700 border-amber-200 shadow-xs font-bold'
                    : isDarkMode
                      ? 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-transparent'
                }`}
                title={isSidebarCollapsed ? "Optimization" : undefined}
              >
                <span className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full bg-[#F9BC05] ${selectedPillar === 'Optimization' ? 'ring-4 ring-amber-500/20' : ''}`} />
                  {!isSidebarCollapsed && <span className="text-xs font-bold">Optimization</span>}
                </span>
                {!isSidebarCollapsed && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    selectedPillar === 'Optimization'
                      ? isDarkMode ? 'bg-yellow-500/20 text-yellow-400' : 'bg-amber-100 text-amber-700'
                      : 'bg-slate-500/10 text-slate-450'
                  }`}>
                    {SOLUTIONS.filter(s => s.pillar === 'Optimization').length}
                  </span>
                )}
              </button>

              {/* Execution (Green) */}
              <button
                onClick={() => handleSelectPillar('Execution')}
                className={`w-full flex items-center transition-all duration-200 border text-left ${
                  isSidebarCollapsed ? 'justify-center p-2.5 rounded-full' : 'justify-between px-4 py-3 rounded-xl'
                } ${
                  selectedPillar === 'Execution'
                    ? isDarkMode
                      ? 'bg-green-500/10 text-green-400 border-green-500/20 shadow-md'
                      : 'bg-green-50 text-green-700 border-green-200 shadow-xs font-bold'
                    : isDarkMode
                      ? 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-transparent'
                }`}
                title={isSidebarCollapsed ? "Execution" : undefined}
              >
                <span className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full bg-[#34A853] ${selectedPillar === 'Execution' ? 'ring-4 ring-green-500/20' : ''}`} />
                  {!isSidebarCollapsed && <span className="text-xs font-bold">Execution</span>}
                </span>
                {!isSidebarCollapsed && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    selectedPillar === 'Execution'
                      ? isDarkMode ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700'
                      : 'bg-slate-500/10 text-slate-450'
                  }`}>
                    {SOLUTIONS.filter(s => s.pillar === 'Execution').length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Bottom Sidebar Info */}
          <div className="space-y-4 pt-6 mt-auto">
            <div className={`border-t ${isDarkMode ? 'border-white/10' : 'border-slate-150'} pt-4`} />
            
            {/* GitHub Open Source link */}
            <div className={`flex ${isSidebarCollapsed ? 'justify-center' : 'px-1'}`}>
              <a
                href="https://github.com/google-marketing-solutions"
                target="_blank"
                rel="noopener noreferrer"
                title="Google Marketing Solutions GitHub"
                className={`flex items-center gap-2 text-xs transition-colors p-1.5 rounded-lg ${
                  isDarkMode
                    ? 'text-slate-400 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Github className="w-4 h-4 shrink-0" />
                {!isSidebarCollapsed && <span className="font-medium">GitHub Repository</span>}
              </a>
            </div>

            {!isSidebarCollapsed && (
              <div className="px-2 text-[9px] text-slate-450 font-light leading-relaxed">
                <span>Google Ads Developer v17.0</span>
                <br />
                <span className="text-slate-450/60">GMS Frameworks v2.1</span>
              </div>
            )}
          </div>
        </aside>

        {/* Right main panel */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Elegant Professional Header */}
          <header className={`py-6 px-4 md:px-8 border-b transition-colors duration-300 ${
            isDarkMode ? 'bg-[#0D0D0E] border-white/10' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  {(!selectedPillar || selectedPillar === 'Planning') && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4] shadow-xs shadow-[#4285F4]/50 animate-pulse" />
                  )}
                  {(!selectedPillar || selectedPillar === 'Measurement') && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335] shadow-xs shadow-[#EA4335]/50 animate-pulse" />
                  )}
                  {(!selectedPillar || selectedPillar === 'Optimization') && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F9BC05] shadow-xs shadow-[#F9BC05]/50 animate-pulse" />
                  )}
                  {(!selectedPillar || selectedPillar === 'Execution') && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#34A853] shadow-xs shadow-[#34A853]/50 animate-pulse" />
                  )}
                  <span className={`text-xs font-bold uppercase tracking-widest ml-1 font-display ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>
                    {headerContent.subtitle}
                  </span>
                </div>
                <h1 className={`text-xl md:text-2xl font-bold tracking-tight font-display ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {headerContent.title}
                </h1>
                <p className={`text-xs md:text-sm mt-1 max-w-2xl font-normal leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {headerContent.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Subtle Minimal Capsule Toggle based on Reference Image */}
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold font-mono tracking-wider uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    {isDarkMode ? 'Cosmic Night' : 'Bright Day'}
                  </span>
                  <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className={`relative w-12 h-7 rounded-full p-0.5 cursor-pointer transition-colors duration-300 outline-none select-none flex items-center ${
                      isDarkMode 
                        ? 'bg-slate-100 border border-slate-200' 
                        : 'bg-[#202124]'
                    }`}
                    aria-label="Toggle brightness mode"
                  >
                    <motion.div
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`w-5 h-5 rounded-full flex items-center justify-center shadow-md ${
                        isDarkMode 
                          ? 'bg-[#121214] translate-x-5' 
                          : 'bg-white translate-x-0'
                      }`}
                    >
                      {isDarkMode ? (
                        <Moon className="w-3.5 h-3.5 text-white fill-white" />
                      ) : (
                        <Sun className="w-3.5 h-3.5 text-[#121214] fill-[#121214]" />
                      )}
                    </motion.div>
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Container */}
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-10">

            {/* Conditional Page Views */}
            {!selectedPillar ? (
              /* LANDING PAGE SPECIFIC: AI Deployment Cohorts Classification */
              <section id="solution-classes-cohorts" className="space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-500" />
                  <h2 className={`text-xs font-bold tracking-wider uppercase font-display ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Solution Cohorts
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Planning Card */}
                  <div
                    onClick={() => handleSelectPillar('Planning')}
                    className={`space-y-3 flex flex-col justify-between p-5 border rounded-2xl cursor-pointer transition-all duration-300 ${
                      isDarkMode 
                        ? 'bg-[#0D0D0E]/60 border-white/10 hover:border-[#4285F4]/50 hover:bg-[#4285F4]/5' 
                        : 'bg-white border-slate-200 shadow-xs hover:border-[#4285F4]/50 hover:bg-[#4285F4]/5'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#4285F4] shadow-xs shadow-[#4285F4]/45" />
                        <h3 className={`text-xs font-black uppercase tracking-wider ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
                          Planning
                        </h3>
                      </div>
                      <p className={`text-[11px] leading-relaxed font-normal ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        Predict market demand, find search trends, and plan high-value search query campaigns.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 items-center pt-2 border-t border-dashed border-slate-200/50 dark:border-white/5">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Blueprints:</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">GIGA</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">Topic Mine</span>
                    </div>
                  </div>

                  {/* Measurement Card */}
                  <div
                    onClick={() => handleSelectPillar('Measurement')}
                    className={`space-y-3 flex flex-col justify-between p-5 border rounded-2xl cursor-pointer transition-all duration-300 ${
                      isDarkMode 
                        ? 'bg-[#0D0D0E]/60 border-white/10 hover:border-[#EA4335]/50 hover:bg-[#EA4335]/5' 
                        : 'bg-white border-slate-200 shadow-xs hover:border-[#EA4335]/50 hover:bg-[#EA4335]/5'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#EA4335] shadow-xs shadow-[#EA4335]/45" />
                        <h3 className={`text-xs font-black uppercase tracking-wider ${isDarkMode ? 'text-red-400' : 'text-red-700'}`}>
                          Measurement
                        </h3>
                      </div>
                      <p className={`text-[11px] leading-relaxed font-normal ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        Track campaign synergy lift, cross-channel audience overlaps, and conversion paths.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 items-center pt-2 border-t border-dashed border-slate-200/50 dark:border-white/5">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Blueprints:</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">Titan</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">Synergy</span>
                    </div>
                  </div>

                  {/* Optimization Card */}
                  <div
                    onClick={() => handleSelectPillar('Optimization')}
                    className={`space-y-3 flex flex-col justify-between p-5 border rounded-2xl cursor-pointer transition-all duration-300 ${
                      isDarkMode 
                        ? 'bg-[#0D0D0E]/60 border-white/10 hover:border-[#F9BC05]/50 hover:bg-[#F9BC05]/5' 
                        : 'bg-white border-slate-200 shadow-xs hover:border-[#F9BC05]/50 hover:bg-[#F9BC05]/5'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#F9BC05] shadow-xs shadow-[#F9BC05]/45" />
                        <h3 className={`text-xs font-black uppercase tracking-wider ${isDarkMode ? 'text-amber-400' : 'text-amber-700'}`}>
                          Optimization
                        </h3>
                      </div>
                      <p className={`text-[11px] leading-relaxed font-normal ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        Restructure Shopping feeds, check compliance, and fix Merchant Center errors on Cloud.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 items-center pt-2 border-t border-dashed border-slate-200/50 dark:border-white/5">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Blueprints:</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400">Restruct</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400">Diag</span>
                    </div>
                  </div>

                  {/* Execution Card */}
                  <div
                    onClick={() => handleSelectPillar('Execution')}
                    className={`space-y-3 flex flex-col justify-between p-5 border rounded-2xl cursor-pointer transition-all duration-300 ${
                      isDarkMode 
                        ? 'bg-[#0D0D0E]/60 border-white/10 hover:border-[#34A853]/50 hover:bg-[#34A853]/5' 
                        : 'bg-white border-slate-200 shadow-xs hover:border-[#34A853]/50 hover:bg-[#34A853]/5'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#34A853] shadow-xs shadow-[#34A853]/45" />
                        <h3 className={`text-xs font-black uppercase tracking-wider ${isDarkMode ? 'text-green-400' : 'text-green-700'}`}>
                          Execution
                        </h3>
                      </div>
                      <p className={`text-[11px] leading-relaxed font-normal ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        Generate high-CTR descriptions, headlines, and export massive creative copy variations.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 items-center pt-2 border-t border-dashed border-slate-200/50 dark:border-white/5">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Blueprints:</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400">Copycat</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400">Genius</span>
                    </div>
                  </div>
                </div>
              </section>
            ) : (
              /* DEDICATED PILLAR PAGE SPECIFIC HEADER: One pillar has its own whole page */
              <div
                className={`border rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden transition-all duration-300 ${
                  isDarkMode
                    ? 'bg-gradient-to-r from-[#0D0D0E] to-[#121214] border-white/10'
                    : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                {/* Visual Accent corresponding to the selected pillar's color */}
                <div className={`absolute top-0 left-0 w-2 h-full ${
                  selectedPillar === 'Planning' ? 'bg-[#4285F4]' :
                  selectedPillar === 'Measurement' ? 'bg-[#EA4335]' :
                  selectedPillar === 'Optimization' ? 'bg-[#F9BC05]' :
                  'bg-[#34A853]'
                }`} />

                <div className="space-y-3 pl-2 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setSelectedPillar(null)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                        isDarkMode
                          ? 'bg-white/5 border-white/10 text-slate-355 hover:bg-white/10 hover:text-white'
                          : 'bg-slate-50 border-slate-250 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shadow-xs'
                      }`}
                    >
                      ← Back to All Pillars
                    </button>
                    <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      selectedPillar === 'Planning' ? 'bg-[#4285F4]/15 border-[#4285F4]/30 text-blue-400' :
                      selectedPillar === 'Measurement' ? 'bg-[#EA4335]/15 border-[#EA4335]/30 text-red-400' :
                      selectedPillar === 'Optimization' ? 'bg-[#F9BC05]/15 border-[#F9BC05]/30 text-yellow-400' :
                      'bg-[#34A853]/15 border-[#34A853]/30 text-green-400'
                    }`}>
                      {selectedPillar} Scope
                    </span>
                  </div>
                  
                  <h2 className={`text-2xl font-extrabold tracking-tight font-display ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Active Solution Class: {selectedPillar} Blueprints
                  </h2>
                  <p className={`text-xs md:text-sm leading-relaxed font-light ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {pillarStats[selectedPillar]?.desc || ''}
                  </p>
                </div>

                <div className={`shrink-0 border rounded-xl p-4 text-center md:text-right min-w-[150px] ${
                  isDarkMode ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-250'
                }`}>
                  <span className={`text-2xl font-black block ${
                    selectedPillar === 'Planning' ? 'text-[#4285F4]' :
                    selectedPillar === 'Measurement' ? 'text-[#EA4335]' :
                    selectedPillar === 'Optimization' ? 'text-[#F9BC05]' :
                    'text-[#34A853]'
                  }`}>
                    {SOLUTIONS.filter(s => s.pillar === selectedPillar).length}
                  </span>
                  <span className={`text-[10px] uppercase font-bold tracking-wider ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                    Available Blueprints
                  </span>
                </div>
              </div>
            )}            {/* SECTION 2: Filter and Search Panel (Only visible on landing page) */}
            {!selectedPillar && (
              <section id="omni-search-panel" className={`border rounded-2xl p-6 shadow-sm space-y-6 transition-colors duration-300 ${
                isDarkMode ? 'bg-[#0D0D0E]/80 border-white/10' : 'bg-white border-slate-200'
              }`}>
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  {/* Search Input */}
                  <div className="relative w-full md:max-w-md">
                    <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search solutions by keyword, GMC, PMax, SA360..."
                      className={`w-full text-sm pl-10 pr-4 py-2.5 rounded-xl transition-all outline-none border ${
                        isDarkMode
                          ? 'bg-white/5 border-white/10 text-white focus:bg-white/10 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500'
                          : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-inner'
                      }`}
                    />
                  </div>

                  {/* Quick Summary state */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>Filtering by:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPlatform && (
                        <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                          Platform: {selectedPlatform}
                          <button onClick={() => setSelectedPlatform(null)} className="hover:text-red-500 ml-0.5">×</button>
                        </span>
                      )}
                      {searchQuery && (
                        <span className="bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-300 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                          Keyword: "{searchQuery}"
                          <button onClick={() => setSearchQuery('')} className="hover:text-red-500 ml-0.5">×</button>
                        </span>
                      )}
                      {!selectedPlatform && !searchQuery && (
                        <span className={`border px-2.5 py-1 rounded-lg font-medium ${isDarkMode ? 'bg-white/5 text-slate-400 border-white/5' : 'bg-slate-50 text-slate-500 border-slate-100 shadow-sm'}`}>
                          All Solutions
                        </span>
                      )}
                    </div>

                    {(selectedPlatform || searchQuery) && (
                      <button
                        id="btn-reset-all"
                        onClick={resetFilters}
                        className="text-xs text-red-500 hover:text-red-600 font-bold underline cursor-pointer ml-2"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                {/* Quick Platform Tags */}
                <div className={`border-t pt-4 ${isDarkMode ? 'border-white/10' : 'border-slate-100'}`}>
                  <span className={`text-[10px] font-bold uppercase tracking-widest block mb-2.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Filter by platform target
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {platformsList.map(platform => {
                      const isSelected = selectedPlatform === platform;
                      return (
                        <button
                          key={platform}
                          onClick={() => setSelectedPlatform(isSelected ? null : platform)}
                          className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer ${
                            isSelected
                              ? isDarkMode
                                ? 'bg-white border-white text-[#0A0A0B] font-bold'
                                : 'bg-blue-600 border-blue-600 text-white font-bold shadow-md'
                              : isDarkMode
                                ? 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20 hover:bg-white/10'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 shadow-sm'
                          }`}
                        >
                          {platform}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* SECTION 3: Detailed Solutions List */}
            <section id="solutions-directory" className="space-y-6">
              <div className={`flex items-center justify-between border-b pb-3 mb-6 ${isDarkMode ? 'border-white/10' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  <h2 className={`text-base font-bold tracking-tight font-display ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Solutions Directory ({filteredSolutions.length} Blueprints matched)
                  </h2>
                </div>
                <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} hidden sm:block`}>Click on any solution to trigger its playground simulation</p>
              </div>

              {filteredSolutions.length > 0 ? (
                <div className="space-y-6">
                  {filteredSolutions.map((solution, index) => (
                    <SolutionCard
                      key={solution.id}
                      solution={solution}
                      isInitiallyExpanded={index === 0 && searchQuery === '' && !selectedPillar && !selectedPlatform}
                      isDarkMode={isDarkMode}
                    />
                  ))}
                </div>
              ) : (
                <div className={`border rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4 shadow-sm ${
                  isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
                }`}>
                  <span className="text-4xl block">🔍</span>
                  <h3 className={`text-base font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>No Solutions Match Your Filter</h3>
                  <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} leading-relaxed`}>
                    We couldn't find any Google Ads AI Solutions matching your current search parameters. Try expanding your search queries or resetting filters.
                  </p>
                  <button
                    id="btn-no-results-reset"
                    onClick={resetFilters}
                    className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-colors border ${
                      isDarkMode
                        ? 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-850'
                    }`}
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </section>

            {/* SECTION 4: Architecture Documentation Info */}
            <section id="technical-architecture-info" className={`border rounded-2xl p-6 md:p-8 space-y-6 shadow-xl transition-colors duration-300 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-[#0D0D0E] to-[#121214] border-white/10 text-slate-200' 
                : 'bg-white border-slate-200 text-slate-800'
            }`}>
              <div className="flex items-center gap-3">
                <span className={`p-2 rounded-xl border ${
                  isDarkMode 
                    ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' 
                    : 'bg-blue-50 text-blue-600 border-blue-200'
                }`}>
                  <Terminal className="w-6 h-6" />
                </span>
                <div>
                  <h3 className={`text-lg font-bold font-display ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Technical Execution & Code Architecture
                  </h3>
                  <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Deploying standard Google Ads solutions within enterprise environments</p>
                </div>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 text-xs ${isDarkMode ? 'text-slate-300' : 'text-slate-650'}`}>
                <div className="space-y-2">
                  <h4 className={`font-bold uppercase tracking-wider text-[10px] ${isDarkMode ? 'text-indigo-400' : 'text-blue-600'}`}>
                    1. Deployment Workflow
                  </h4>
                  <p className="leading-relaxed font-light">
                    All templates listed are open-source and hosted in the official Google Marketing Solutions registry. Deploying them involves provisioning standard GCP resources (Cloud Run, Vertex AI) and configuring secure environment keys.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className={`font-bold uppercase tracking-wider text-[10px] ${isDarkMode ? 'text-indigo-400' : 'text-blue-600'}`}>
                    2. Standard API Integrations
                  </h4>
                  <p className="leading-relaxed font-light">
                    These tools leverage the <strong>Google Ads API</strong> via developer tokens for keyword parsing and structural changes. Looker Studio dashboards fetch direct BigQuery analytics exports generated by our automation scripts.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className={`font-bold uppercase tracking-wider text-[10px] ${isDarkMode ? 'text-indigo-400' : 'text-blue-600'}`}>
                    3. Gemini Pro Large Models
                  </h4>
                  <p className="leading-relaxed font-light">
                    Execution utilities (Copycat, Description Genius, Topic Mine) execute prompt template sequences against Vertex AI models, generating optimized search copy ready for bulk editor spreadsheet imports.
                  </p>
                </div>
              </div>

              <div className={`border-t pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] ${
                isDarkMode ? 'border-white/10 text-slate-500' : 'border-slate-100 text-slate-450'
              }`}>
                <span>Powered by Google Ads API & Vertex AI Engine</span>
                <span>Ref: google-marketing-solutions v2.1</span>
              </div>
            </section>

          </main>

          {/* Footer */}
          <footer className={`border-t mt-20 py-8 px-4 text-center text-xs font-medium transition-colors duration-300 ${
            isDarkMode ? 'bg-[#0D0D0E] border-white/10 text-slate-500' : 'bg-white border-slate-250 text-slate-500 shadow-inner'
          }`}>
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
              <p>© 2026 Google Ads AI Solutions Interactive Infographic.</p>
              <div className="flex gap-4">
                <a href="https://github.com/google-marketing-solutions" target="_blank" rel="noopener noreferrer" className={`transition-colors ${
                  isDarkMode ? 'hover:text-slate-200 text-slate-400' : 'hover:text-slate-800 text-slate-600'
                }`}>
                  GitHub Organization
                </a>
                <span className={isDarkMode ? 'text-white/10' : 'text-slate-200'}>|</span>
                <span className={isDarkMode ? 'text-slate-500' : 'text-slate-500'}>For demonstration and structural onboarding purposes</span>
              </div>
            </div>
          </footer>

        </div>
      </div>

    </div>
  );
}
