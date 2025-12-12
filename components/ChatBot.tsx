
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Info } from 'lucide-react';
import { getFinancialAdvice } from '../services/gemini';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const ChatBot: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm your AI financial buddy. Ask me anything about saving, credit cards, or budgeting for your Road From Zero journey!" }
  ]);
  const [loading, setLoading] = useState(false);
  // Use a ref for the container instead of a dummy element to prevent full page scroll
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
        const { scrollHeight, clientHeight } = scrollContainerRef.current;
        scrollContainerRef.current.scrollTo({
            top: scrollHeight - clientHeight,
            behavior: 'smooth'
        });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    const advice = await getFinancialAdvice(userMessage);

    setMessages(prev => [...prev, { role: 'assistant', content: advice }]);
    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-stone-900 rounded-xl shadow-lg border border-stone-100 dark:border-stone-800 overflow-hidden h-[600px] flex flex-col transition-colors duration-300">
      <div className="p-4 bg-stone-900 dark:bg-stone-950 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="p-2 bg-stone-800 dark:bg-stone-900 rounded-full">
                <Bot size={20} className="text-warm-clay" />
            </div>
            <div>
                <h4 className="font-medium text-sm">Road From Zero AI Mentor</h4>
                <p className="text-xs text-stone-400">Powered by Gemini</p>
            </div>
        </div>
      </div>

      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50 dark:bg-stone-800 scroll-smooth"
      >
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-stone-800 dark:bg-stone-950 text-white rounded-br-none' 
                : 'bg-white dark:bg-stone-700 border border-stone-200 dark:border-stone-600 text-stone-700 dark:text-stone-100 rounded-bl-none shadow-sm'
            }`}>
              {msg.role === 'user' ? (
                  msg.content
              ) : (
                  <ReactMarkdown
                    components={{
                        p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc ml-4 mb-2 space-y-1" {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal ml-4 mb-2 space-y-1" {...props} />,
                        li: ({node, ...props}) => <li {...props} />,
                        strong: ({node, ...props}) => <span className="font-bold text-warm-clay" {...props} />,
                        a: ({node, ...props}) => <a className="text-warm-clay hover:underline" target="_blank" rel="noopener noreferrer" {...props} />,
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-stone-700 border border-stone-200 dark:border-stone-600 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
              <Loader2 className="h-4 w-4 animate-spin text-stone-400 dark:text-stone-300" />
            </div>
          </div>
        )}
      </div>

      {/* Input Area & Disclaimer */}
      <div className="bg-white dark:bg-stone-900 border-t border-stone-100 dark:border-stone-800">
        <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about Roth IRAs, travel saving..."
                    className="flex-1 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-100 text-sm rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-warm-clay/20 focus:border-warm-clay transition-all"
                />
                <button 
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                    className="p-2.5 bg-stone-900 dark:bg-stone-700 text-white rounded-full hover:bg-warm-clay disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <Send size={18} />
                </button>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-stone-400 dark:text-stone-500">
                <Info size={10} />
                <span>AI can make mistakes. Please verify financial information.</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
