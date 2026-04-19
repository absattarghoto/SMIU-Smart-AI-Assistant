
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Minus, 
  Search, 
  GraduationCap, 
  DollarSign, 
  Calendar, 
  Users, 
  HelpCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { INITIAL_FAQS } from '../utils/faqData';
import type { FAQCategory } from '../utils/faqData';

const categoryIcons: { [key: string]: React.ElementType } = {
  'Admissions': GraduationCap,
  'Fees & Finance': DollarSign,
  'Exams & Schedule': Calendar,
  'Campus Life': Users,
};

export default function FAQ() {
  const [faqs] = useState<FAQCategory[]>(INITIAL_FAQS);
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>(faqs[0]?.category || '');

  const toggleFAQ = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const filteredFaqs = faqs.map(cat => ({
    ...cat,
    questions: cat.questions.filter(q => 
      (cat.category === activeCategory) &&
      (q.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
       q.a.toLowerCase().includes(searchTerm.toLowerCase()))
    )
  })).filter(cat => cat.questions.length > 0);

  const categories = faqs.map(f => f.category);

  const getIcon = (category: string) => {
    return categoryIcons[category] || HelpCircle;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 bg-gray-50 dark:bg-black overflow-hidden transition-colors duration-500">
        {/* Decorative background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 dark:bg-blue-600/20 blur-[120px] rounded-full translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-1/2 h-full bg-purple-600/10 dark:bg-purple-600/20 blur-[120px] rounded-full -translate-x-1/2" />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 px-6 py-2 rounded-full bg-blue-600/10 dark:bg-blue-600/20 backdrop-blur-md border border-blue-400/20 dark:border-blue-400/30 text-blue-600 dark:text-blue-300 font-semibold text-sm mb-2 sm:mb-4"
          >
            <HelpCircle size={16} className="animate-pulse" />
            <span>Support Center</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-tight"
          >
            How can we <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
              Help you today?
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative max-w-2xl mx-auto"
          >
            <div className="absolute inset-0 bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-[2rem] sm:rounded-[32px] border border-gray-200 dark:border-white/10 shadow-2xl transition-colors duration-500" />
            <Search className="absolute left-5 sm:left-6 top-1/2 -translate-y-1/2 text-blue-600 dark:text-blue-400 w-5 h-5 sm:w-6 sm:h-6" />
            <input
              type="text"
              placeholder="Search for questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="relative w-full pl-12 sm:pl-16 pr-6 sm:pr-8 py-5 sm:py-6 bg-transparent text-gray-900 dark:text-white rounded-[2rem] sm:rounded-[32px] focus:outline-none text-base sm:text-lg placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-colors duration-500"
            />
          </motion.div>
        </div>
      </section>

      {/* --- CATEGORY TABS --- */}
      <section className="py-8 sm:py-12 px-4 border-b border-gray-100 dark:border-dark-800 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md z-20 transition-colors duration-300">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-2 sm:gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 sm:px-8 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-all ${
                activeCategory === cat 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' 
                : 'bg-gray-100 dark:bg-dark-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* --- FAQ CONTENT --- */}
      <section className="py-16 sm:py-24 px-4 max-w-5xl mx-auto bg-white dark:bg-dark-900 transition-colors duration-300">
        {filteredFaqs.length > 0 ? (
          <div className="space-y-12 sm:space-y-20">
            {filteredFaqs.map((category, catIdx) => {
              const Icon = getIcon(category.category);
              return (
                <div key={category.category} className="space-y-8 sm:space-y-10">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4 sm:space-x-6"
                  >
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-50 dark:bg-blue-900/30 rounded-xl sm:rounded-[24px] flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100/50 dark:border-blue-900/50 transition-colors duration-300">
                      <Icon size={24} className="sm:size-8" strokeWidth={2.5} />
                    </div>
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">{category.category}</h2>
                      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-medium">Frequently asked questions about {category.category.toLowerCase()}</p>
                    </div>
                  </motion.div>

                  <div className="grid gap-4">
                    {category.questions.map((faq, qIdx) => {
                      const id = `${catIdx}-${qIdx}`;
                      const isOpen = openIndex === id;

                      return (
                        <motion.div
                          key={faq.q}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: qIdx * 0.05 }}
                          className={`group border rounded-2xl sm:rounded-[32px] transition-all duration-300 ${
                            isOpen 
                            ? 'bg-white dark:bg-dark-800 border-blue-600 shadow-xl shadow-blue-600/5 ring-4 ring-blue-600/5' 
                            : 'bg-white dark:bg-dark-800 border-gray-100 dark:border-dark-700 hover:border-blue-200 dark:hover:border-blue-900/50 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-none'
                          }`}
                        >
                          <button
                            onClick={() => toggleFAQ(id)}
                            className="w-full px-5 sm:px-8 py-5 sm:py-7 flex items-center justify-between text-left"
                          >
                            <span className={`text-base sm:text-lg font-bold transition-colors ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-gray-100'}`}>
                              {faq.q}
                            </span>
                            <div className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl transition-all duration-300 flex-shrink-0 ${
                              isOpen ? 'bg-blue-600 text-white rotate-180' : 'bg-gray-50 dark:bg-dark-700 text-gray-400 dark:text-gray-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                            }`}>
                              {isOpen ? <Minus size={18} className="sm:size-5" /> : <Plus size={18} className="sm:size-5" />}
                            </div>
                          </button>

                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                className="overflow-hidden"
                              >
                                <div className="px-5 sm:px-8 pb-6 sm:pb-8">
                                  <div className="h-px w-full bg-gray-100 dark:bg-dark-700 mb-4 sm:mb-6" />
                                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base sm:text-lg font-medium">
                                    {faq.a}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-gray-50 dark:bg-dark-800 rounded-[48px] border-2 border-dashed border-gray-200 dark:border-dark-700 transition-colors duration-300"
          >
            <div className="w-24 h-24 bg-white dark:bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Search size={40} className="text-gray-300 dark:text-gray-500" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">No results found</h3>
            <p className="text-gray-500 dark:text-gray-400 text-lg">We couldn't find anything matching your search.</p>
          </motion.div>
        )}
      </section>

      {/* --- CONTACT CTA --- */}
      <section className="py-24 px-4 bg-white dark:bg-dark-900 transition-colors duration-300">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[48px] p-12 md:p-20 relative overflow-hidden text-center text-white shadow-2xl shadow-blue-200 dark:shadow-none transition-colors duration-300">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-6xl font-black">Still have questions?</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Our team is here to help you. If you couldn't find your answer, feel free to contact us or use our smart AI assistant.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
              <Link
                to="/contact"
                className="px-10 py-5 bg-white text-blue-600 rounded-[24px] font-black text-lg hover:bg-blue-50 transition-all shadow-xl"
              >
                Contact Support
              </Link>
              <button
                className="px-10 py-5 bg-blue-500/30 backdrop-blur-md border border-white/20 text-white rounded-[24px] font-black text-lg hover:bg-white/10 transition-all"
              >
                Chat with AI
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
