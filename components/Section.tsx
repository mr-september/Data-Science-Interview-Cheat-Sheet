import React from 'react';
import { ChevronDown, ChevronUp, Bot } from 'lucide-react';
import { useFontSize } from '../contexts/FontSizeContext';

interface SectionProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  isOpen: boolean;
  toggle: () => void;
  onQuiz?: () => void;
}

const Section: React.FC<SectionProps> = ({ title, icon: Icon, children, isOpen, toggle, onQuiz }) => {
  const { fontSize } = useFontSize();

  const sizes = {
    normal: { title: 'text-lg', content: 'text-sm' },
    large: { title: 'text-xl', content: 'text-base' },
    xlarge: { title: 'text-2xl', content: 'text-lg' }
  }[fontSize];

  return (
    <div className="break-inside-avoid mb-6 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors duration-200 print:border-gray-300 print:shadow-none print:mb-4">
      <div 
        className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 print:bg-transparent print:border-b-2 print:border-gray-800 print:py-2 print:px-0"
      >
        <button onClick={toggle} className="flex-1 flex items-center gap-2 text-left">
          <Icon size={20} className="text-blue-600 dark:text-blue-400 print:text-black" />
          <span className={`font-bold text-slate-800 dark:text-slate-100 ${sizes.title} print:text-black`}>{title}</span>
        </button>
        
        <div className="flex items-center gap-3">
          {onQuiz && isOpen && (
            <button 
              onClick={(e) => { e.stopPropagation(); onQuiz(); }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-full transition-colors print:hidden"
              title="Test yourself on this topic with AI"
            >
              <Bot size={14} />
              Quiz Me
            </button>
          )}
          <button onClick={toggle} className="text-slate-500 print:hidden">
            {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>
      <div className={`${isOpen ? 'block' : 'hidden'} print:block p-4 ${sizes.content} text-slate-700 dark:text-slate-300 print:text-black print:px-0`}>
        {children}
      </div>
    </div>
  );
};

export default Section;