import React, { useState, useMemo, useEffect } from 'react';
import { 
  Printer, 
  Moon, 
  Sun,
  Type,
  Search
} from 'lucide-react';
import Section from './components/Section';
import QuizModal from './components/QuizModal';
import { FontSizeContext, FontSize } from './contexts/FontSizeContext';
import { cheatSheetData } from './data/cheatSheetContent';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState<FontSize>('normal');
  const [searchTerm, setSearchTerm] = useState('');
  const [quizTopic, setQuizTopic] = useState<string | null>(null);

  // Initialize expanded state with all true
  const [expanded, setExpanded] = useState<{[key: string]: boolean}>(
    cheatSheetData.reduce((acc, item) => ({...acc, [item.id]: true}), {})
  );

  // Sync dark mode to document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleSection = (key: string) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAll = (state: boolean) => {
    const newState = cheatSheetData.reduce((acc: any, item) => {
      acc[item.id] = state;
      return acc;
    }, {});
    setExpanded(newState);
  };

  const handlePrint = () => {
    window.print();
  };

  // Filter content based on search
  const filteredData = useMemo(() => {
    if (!searchTerm) return cheatSheetData;
    const lowerTerm = searchTerm.toLowerCase();
    
    return cheatSheetData.filter(section => {
      // Check title
      if (section.title.toLowerCase().includes(lowerTerm)) return true;
      // Check keywords
      if (section.keywords.some(k => k.toLowerCase().includes(lowerTerm))) return true;
      // Check content ID (as a proxy for checking content text is hard with ReactNodes)
      return false;
    });
  }, [searchTerm]);

  return (
    <FontSizeContext.Provider value={{ fontSize }}>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300 print:bg-white">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 print:static print:bg-transparent print:border-none print:p-0 print:mb-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight print:text-3xl print:text-black">
                <span className="text-blue-600 dark:text-blue-400 print:text-black">DS</span> Interview Cheat Sheet
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 print:text-gray-600">Python • SQL • A/B Testing • Modeling • GenAI</p>
            </div>
            
            {/* Search Bar */}
            <div className="flex-1 max-w-md w-full md:mx-6 print:hidden">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={16} className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input 
                  type="text"
                  placeholder="Search topics, syntax, or keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-900 transition-all sm:text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 print:hidden">
               {/* Font Size Selector */}
               <div className="flex items-center gap-1.5 px-2 py-1.5 bg-slate-200 dark:bg-slate-800 rounded hover:bg-slate-300 transition-colors">
                  <Type size={14} className="text-slate-700 dark:text-slate-300" />
                  <select 
                    value={fontSize} 
                    onChange={(e) => setFontSize(e.target.value as FontSize)}
                    className="bg-transparent text-xs font-medium text-slate-700 dark:text-slate-300 outline-none border-none cursor-pointer appearance-none pr-2"
                    aria-label="Font Size"
                  >
                    <option value="normal">Normal</option>
                    <option value="large">Large</option>
                    <option value="xlarge">Extra</option>
                  </select>
               </div>

               <div className="hidden sm:flex gap-2">
                 <button onClick={() => toggleAll(true)} className="px-3 py-1.5 text-xs font-medium bg-slate-200 dark:bg-slate-800 rounded hover:bg-slate-300 text-slate-700 dark:text-slate-300 transition-colors">Expand All</button>
                 <button onClick={() => toggleAll(false)} className="px-3 py-1.5 text-xs font-medium bg-slate-200 dark:bg-slate-800 rounded hover:bg-slate-300 text-slate-700 dark:text-slate-300 transition-colors">Collapse</button>
               </div>

              <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors shadow-sm"
                title="Print Cheat Sheet"
              >
                <Printer size={18} /> <span className="hidden sm:inline">Print</span>
              </button>
              
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300"
                aria-label="Toggle Dark Mode"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto p-4 pb-20 print:p-0">
          <div className="columns-1 md:columns-2 gap-6 space-y-6 print:block print:columns-auto print:space-y-0">
            {filteredData.map((section) => (
              <Section
                key={section.id}
                title={section.title}
                icon={section.icon}
                isOpen={expanded[section.id]}
                toggle={() => toggleSection(section.id)}
                onQuiz={() => setQuizTopic(section.title)}
              >
                {section.content}
              </Section>
            ))}
          </div>

          {filteredData.length === 0 && (
             <div className="text-center py-20 text-slate-500 dark:text-slate-400">
                <p className="text-lg">No topics found matching "{searchTerm}"</p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="mt-4 text-blue-600 hover:underline"
                >
                  Clear search
                </button>
             </div>
          )}
        </main>

        <QuizModal 
          isOpen={!!quizTopic} 
          onClose={() => setQuizTopic(null)} 
          topic={quizTopic || ''} 
        />
      </div>
    </FontSizeContext.Provider>
  );
};

export default App;