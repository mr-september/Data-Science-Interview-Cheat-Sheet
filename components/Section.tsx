import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useFontSize } from '../contexts/FontSizeContext';

interface SectionProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  isOpen: boolean;
  toggle: () => void;
}

const Section: React.FC<SectionProps> = ({ title, icon: Icon, children, isOpen, toggle }) => {
  const { fontSize } = useFontSize();

  const sizes = {
    normal: { title: 'text-lg', content: 'text-sm' },
    large: { title: 'text-xl', content: 'text-base' },
    xlarge: { title: 'text-2xl', content: 'text-lg' }
  }[fontSize];

  return (
    <div className="break-inside-avoid mb-6 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors duration-200 print:border-gray-300 print:shadow-none print:mb-4">
      <button 
        onClick={toggle}
        className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 print:bg-transparent print:border-b-2 print:border-gray-800 print:py-2 print:px-0"
      >
        <div className={`flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100 ${sizes.title} print:text-black`}>
          <Icon size={20} className="text-blue-600 dark:text-blue-400 print:text-black" />
          {title}
        </div>
        <span className="print:hidden text-slate-500">
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
      <div className={`${isOpen ? 'block' : 'hidden'} print:block p-4 ${sizes.content} text-slate-700 dark:text-slate-300 print:text-black print:px-0`}>
        {children}
      </div>
    </div>
  );
};

export default Section;