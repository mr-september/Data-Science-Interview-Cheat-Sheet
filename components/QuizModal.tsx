import React, { useState, useEffect } from 'react';
import { X, Bot, ChevronRight, Loader2, Key, ExternalLink, Trash2 } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  topic: string;
}

const QuizModal: React.FC<QuizModalProps> = ({ isOpen, onClose, topic }) => {
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [error, setError] = useState('');
  
  // API Key State
  const [apiKey, setApiKey] = useState('');
  const [needsKey, setNeedsKey] = useState(false);

  useEffect(() => {
    if (isOpen && topic) {
      checkKeyAndLoad();
    } else if (!isOpen) {
      // Reset state on close
      setQuestion('');
      setAnswer('');
      setShowAnswer(false);
      setError('');
      setLoading(false);
    }
  }, [isOpen, topic]);

  const checkKeyAndLoad = () => {
    // 1. Check Environment Variable
    const envKey = process.env.API_KEY;
    if (envKey) {
      setNeedsKey(false);
      generateQuestion(envKey);
      return;
    }

    // 2. Check Local Storage
    const storedKey = localStorage.getItem('gemini_api_key');
    if (storedKey) {
      setNeedsKey(false);
      generateQuestion(storedKey);
    } else {
      setNeedsKey(true);
    }
  };

  const handleSaveKey = () => {
    if (!apiKey.trim()) return;
    localStorage.setItem('gemini_api_key', apiKey.trim());
    setNeedsKey(false);
    generateQuestion(apiKey.trim());
  };

  const handleClearKey = () => {
    localStorage.removeItem('gemini_api_key');
    setApiKey('');
    setNeedsKey(true);
    setQuestion('');
    setError('');
  };

  const generateQuestion = async (keyToUse: string) => {
    setLoading(true);
    setError('');
    setShowAnswer(false);
    
    try {
      const ai = new GoogleGenAI({ apiKey: keyToUse });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate a challenging, single Data Science interview question about "${topic}". Provide a concise, expert-level answer.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              answer: { type: Type.STRING }
            },
            required: ["question", "answer"]
          }
        }
      });

      const text = response.text;
      if (text) {
        const data = JSON.parse(text);
        setQuestion(data.question);
        setAnswer(data.answer);
      }
    } catch (err: any) {
      console.error(err);
      // Handle Invalid Key specifically
      if (err.toString().includes('400') || err.toString().includes('API key')) {
         setError("Invalid API Key. Please clear and try again.");
      } else {
         setError(err.message || "Failed to contact the AI interviewer.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // Environment keys cannot be cleared via UI
  const isUsingEnvKey = !!process.env.API_KEY;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 print:hidden">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-700 flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-lg">
            <Bot size={24} />
            <span>AI Mock Interview: {topic}</span>
          </div>
          <div className="flex items-center gap-2">
             {!needsKey && !isUsingEnvKey && (
                <button 
                  onClick={handleClearKey}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                  title="Remove API Key"
                >
                  <Trash2 size={18} />
                </button>
             )}
            <button onClick={onClose} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <X size={24} className="text-slate-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 flex-1">
          {needsKey ? (
             /* API Key Entry View */
             <div className="flex flex-col items-center justify-center py-8 space-y-6 text-center">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-full text-blue-600 dark:text-blue-400">
                  <Key size={32} />
                </div>
                <div className="space-y-2 max-w-md">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Enter your Gemini API Key</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    To use the AI quiz feature, you need a valid API key from Google AI Studio. Your key is stored locally in your browser.
                  </p>
                </div>
                
                <div className="w-full max-w-sm space-y-3">
                   <input 
                    type="password" 
                    placeholder="Paste API Key here..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none"
                   />
                   <button 
                    onClick={handleSaveKey}
                    disabled={!apiKey.trim()}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                   >
                     Save & Start Quiz
                   </button>
                </div>

                <a 
                  href="https://aistudio.google.com/app/apikey" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs text-blue-500 hover:underline"
                >
                  Get an API key here <ExternalLink size={12} />
                </a>
             </div>
          ) : loading ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500">
              <Loader2 size={40} className="animate-spin mb-4 text-blue-500" />
              <p>Thinking of a tricky question...</p>
            </div>
          ) : error ? (
             /* Error View */
             <div className="flex flex-col items-center justify-center py-8 space-y-4">
               <div className="text-red-500 text-center max-w-md">{error}</div>
               <div className="flex gap-3">
                <button 
                  onClick={() => checkKeyAndLoad()}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-md text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Try Again
                </button>
                {!isUsingEnvKey && (
                  <button 
                    onClick={handleClearKey}
                    className="px-4 py-2 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 rounded-md text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    Reset Key
                  </button>
                )}
               </div>
             </div>
          ) : (
            /* Quiz View */
            <>
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Question</h3>
                <div className="text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                  {question}
                </div>
              </div>

              {showAnswer ? (
                <div className="space-y-2 animate-in slide-in-from-bottom-4 duration-300">
                  <div className="h-px bg-slate-200 dark:bg-slate-800 my-4" />
                  <h3 className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-wider">Expert Answer</h3>
                  <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {answer}
                  </div>
                </div>
              ) : (
                <div className="pt-4 flex justify-center">
                   <button 
                    onClick={() => setShowAnswer(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full font-medium text-slate-700 dark:text-slate-200 transition-all"
                  >
                    Reveal Answer <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!loading && !needsKey && !error && (
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex justify-end">
             <button 
              onClick={() => checkKeyAndLoad()} 
              disabled={loading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              New Question
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizModal;