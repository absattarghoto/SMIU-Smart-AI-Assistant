
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Mic, Bot, Minimize2 } from 'lucide-react';
import { INITIAL_FAQS } from '../utils/faqData';

interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
  timestamp: Date;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm the SMIU Smart AI Assistant. How can I help you today?",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const findBestMatch = (query: string) => {
    const normalizedQuery = query.toLowerCase().trim();
    
    let bestMatch = { q: '', a: '', score: 0 };

    INITIAL_FAQS.forEach(cat => {
      cat.questions.forEach(faq => {
        const q = faq.q.toLowerCase();
        
        // Simple scoring based on word inclusion
        const queryWords = normalizedQuery.split(/\s+/);
        
        let matchCount = 0;
        queryWords.forEach(word => {
          if (word.length > 2 && q.includes(word)) {
            matchCount++;
          }
        });

        const score = matchCount / Math.max(queryWords.length, 1);
        
        if (score > bestMatch.score) {
          bestMatch = { ...faq, score };
        }
      });
    });

    if (bestMatch.score > 0.3) {
      return bestMatch.a;
    }

    return "I'm not quite sure about that. You can try asking about admissions, fees, or campus life, or contact our support team for more details!";
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: userText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue('');

    // AI response logic
    setTimeout(() => {
      const responseText = findBestMatch(userText);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-[90vw] sm:w-[420px] h-[600px] bg-white dark:bg-dark-800 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-gray-100 dark:border-dark-700 flex flex-col overflow-hidden transition-colors duration-300"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex items-center justify-between text-white relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
              
              <div className="relative flex items-center space-x-4">
                <div className="bg-white/20 backdrop-blur-md p-2.5 rounded-2xl border border-white/20 shadow-lg transition-transform">
                  <Bot size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg tracking-tight">SMIU AI Assistant</h3>
                  <div className="flex items-center space-x-2 text-xs text-blue-100 font-medium uppercase tracking-widest">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                    <span>Always Active</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="relative hover:bg-white/20 p-2.5 rounded-xl transition-all duration-200 active:scale-90"
              >
                <Minimize2 size={20} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30 dark:bg-dark-900/30 transition-colors duration-300"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'ai' ? 'justify-start' : 'justify-end'} group`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm transition-all duration-300 ${
                      msg.sender === 'ai'
                        ? 'bg-white dark:bg-dark-700 text-gray-800 dark:text-gray-100 rounded-tl-none border border-gray-100 dark:border-dark-600 group-hover:shadow-md'
                        : 'bg-blue-600 text-white rounded-tr-none shadow-blue-500/20 group-hover:shadow-lg group-hover:shadow-blue-500/30'
                    }`}
                  >
                    {msg.text}
                    <div className={`text-[10px] mt-2 font-medium opacity-50 ${
                      msg.sender === 'ai' ? 'text-gray-400 dark:text-gray-300' : 'text-blue-100'
                    }`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-6 bg-white dark:bg-dark-800 border-t border-gray-100 dark:border-dark-700 transition-colors duration-300">
              <div className="relative flex items-center group">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  className="w-full pl-12 pr-14 py-4 bg-gray-50 dark:bg-dark-900 border border-gray-100 dark:border-dark-700 rounded-[1.5rem] text-sm dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white dark:focus:bg-dark-900 transition-all duration-300"
                />
                <div className="absolute left-4 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                  <MessageCircle size={20} />
                </div>
                <div className="absolute right-2 flex space-x-1">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20">
                    <Mic size={20} />
                  </button>
                  <button
                    onClick={handleSendMessage}
                    className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-500/20 active:scale-90"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 group relative overflow-hidden flex-shrink-0 ${
          isOpen ? 'bg-white dark:bg-dark-800 text-blue-600 dark:text-blue-400 border border-gray-100 dark:border-dark-700' : 'bg-blue-600 text-white'
        }`}
      >
        {!isOpen && (
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 animate-gradient-x opacity-0 group-hover:opacity-100 transition-opacity"></div>
        )}
        <div className="relative z-10">
          {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
        </div>
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white dark:border-dark-900 rounded-full"></div>
        )}
      </motion.button>
    </div>
  );
}
