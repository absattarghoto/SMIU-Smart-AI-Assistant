
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Bot, 
  X,
  Save,
  Trash2,
  Edit3,
  Filter,
  ArrowUpDown,
  MoreVertical,
  FileText,
  ShieldCheck,
  ChevronLeft,
  ChevronRight as ChevronRightIcon
} from 'lucide-react';
import { INITIAL_FAQS } from '../utils/faqData';
import type { FAQCategory } from '../utils/faqData';

export default function Admin() {
  const [faqs, setFaqs] = useState<FAQCategory[]>(INITIAL_FAQS);
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingFaq, setEditingFaq] = useState<{ category: string, q: string, a: string, originalQ: string } | null>(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;

  // New FAQ form state
  const [newCategory, setNewCategory] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory || !newQuestion || !newAnswer) return;

    const newFaqs = [...faqs];
    const categoryIndex = newFaqs.findIndex(c => c.category === newCategory);
    
    if (categoryIndex > -1) {
      newFaqs[categoryIndex].questions = [{ q: newQuestion, a: newAnswer }, ...newFaqs[categoryIndex].questions];
    } else {
      newFaqs.unshift({ category: newCategory, questions: [{ q: newQuestion, a: newAnswer }] });
    }
    
    setFaqs(newFaqs);
    setNewCategory('');
    setNewQuestion('');
    setNewAnswer('');
    setIsAdding(false);
  };

  const handleDeleteFaq = (category: string, question: string) => {
    if (window.confirm('Are you sure you want to remove this data from the AI database?')) {
      const newFaqs = faqs.map(cat => {
        if (cat.category === category) {
          return {
            ...cat,
            questions: cat.questions.filter(q => q.q !== question)
          };
        }
        return cat;
      }).filter(cat => cat.questions.length > 0);
      setFaqs(newFaqs);
    }
  };

  const handleUpdateFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq) return;

    const newFaqs = faqs.map(cat => {
      if (cat.category === editingFaq.category) {
        return {
          ...cat,
          questions: cat.questions.map(q => 
            q.q === editingFaq.originalQ ? { q: editingFaq.q, a: editingFaq.a } : q
          )
        };
      }
      return cat;
    });
    setFaqs(newFaqs);
    setEditingFaq(null);
  };

  // Flatten and filter for table display
  const filteredFaqs = useMemo(() => {
    const flattened = faqs.flatMap(cat => 
      cat.questions.map(q => ({ category: cat.category, ...q }))
    );
    
    return flattened.filter(item => 
      item.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.a.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [faqs, searchTerm]);

  // Pagination logic
  const totalPages = Math.ceil(filteredFaqs.length / rowsPerPage);
  const paginatedFaqs = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredFaqs.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredFaqs, currentPage]);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-dark-900 font-sans selection:bg-primary-100 dark:selection:bg-primary-900/30 selection:text-primary-700 dark:selection:text-primary-300 transition-colors duration-300">
      {/* Premium Header/Banner */}
      <div className="bg-white dark:bg-dark-800 border-b border-neutral-200 dark:border-dark-700 sticky top-0 z-30 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <div className="bg-gradient-to-br from-primary-600 to-secondary-600 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl shadow-lg shadow-primary-200 dark:shadow-none">
            <ShieldCheck className="text-white w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black text-neutral-900 dark:text-white tracking-tight leading-none sm:leading-normal">Admin Portal</h1>
            <p className="text-[8px] sm:text-[10px] text-primary-600 dark:text-primary-400 font-black uppercase tracking-[0.2em]">Management</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="hidden lg:flex items-center space-x-1 px-3 py-1.5 bg-neutral-100 dark:bg-dark-700 rounded-full text-neutral-600 dark:text-gray-300 text-xs font-bold border border-neutral-200 dark:border-dark-600 transition-colors">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse mr-1" />
            System Live
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsAdding(true)}
            className="flex items-center space-x-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-neutral-950 dark:bg-white dark:text-dark-900 text-white rounded-lg sm:rounded-xl font-bold shadow-xl shadow-neutral-200 dark:shadow-none hover:bg-neutral-900 dark:hover:bg-gray-100 transition-all text-xs sm:text-sm"
          >
            <Plus size={16} className="sm:size-[18px]" />
            <span>Add Entry</span>
          </motion.button>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-10 space-y-8 sm:space-y-10">
        {/* Hero & Stats Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white leading-[1.1] tracking-tighter"
            >
              Control your <br />
              <span className="text-gradient">
                AI Knowledge Base
              </span>
            </motion.h2>
            <p className="text-neutral-500 dark:text-gray-400 text-base sm:text-lg max-w-xl font-medium leading-relaxed">
              Manage the core intelligence of your university's AI assistant. 
              Train the chatbot with precise data in a premium interface.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-white dark:bg-dark-800 p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-neutral-200 dark:border-dark-700 shadow-sm space-y-2 group hover:border-primary-300 dark:hover:border-primary-500 transition-all">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:bg-primary-600 dark:group-hover:bg-primary-500 group-hover:text-white transition-all">
                <FileText size={16} className="sm:size-5" />
              </div>
              <p className="text-neutral-400 dark:text-gray-500 text-[8px] sm:text-xs font-bold uppercase tracking-widest">Total FAQs</p>
              <h4 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                {filteredFaqs.length}
              </h4>
            </div>
            <div className="bg-white dark:bg-dark-800 p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-neutral-200 dark:border-dark-700 shadow-sm space-y-2 group hover:border-secondary-300 dark:hover:border-secondary-500 transition-all">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-secondary-50 dark:bg-secondary-900/30 text-secondary-600 dark:text-secondary-400 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:bg-secondary-600 dark:group-hover:bg-secondary-500 group-hover:text-white transition-all">
                <Bot size={16} className="sm:size-5" />
              </div>
              <p className="text-neutral-400 dark:text-gray-500 text-[8px] sm:text-xs font-bold uppercase tracking-widest">AI Status</p>
              <h4 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">Active</h4>
            </div>
          </div>
        </div>

        {/* Data Management Section */}
        <div className="bg-white dark:bg-dark-800 rounded-[1.5rem] sm:rounded-[2.5rem] border border-neutral-200 dark:border-dark-700 shadow-sm overflow-hidden flex flex-col transition-colors duration-300">
          {/* Table Toolbar */}
          <div className="p-4 sm:p-8 border-b border-neutral-100 dark:border-dark-700 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div className="relative flex-1 max-w-xl w-full">
              <Search className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-gray-500 sm:size-[18px]" size={16} />
              <input
                type="text"
                placeholder="Filter database..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 sm:pl-14 pr-4 sm:pr-6 py-3 sm:py-4 bg-neutral-50 dark:bg-dark-900 border border-neutral-200 dark:border-dark-700 rounded-xl sm:rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/5 dark:focus:ring-primary-900/10 focus:border-primary-600/30 dark:focus:border-primary-500 transition-all text-sm sm:text-base text-neutral-700 font-medium"
              />
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-5 py-3.5 bg-white dark:bg-dark-700 border border-neutral-200 dark:border-dark-600 text-neutral-600 dark:text-gray-300 rounded-2xl font-bold hover:bg-neutral-50 dark:hover:bg-dark-600 transition-all text-sm shadow-sm">
                <Filter size={16} />
                <span>Filter</span>
              </button>
              <button className="flex items-center space-x-2 px-5 py-3.5 bg-white dark:bg-dark-700 border border-neutral-200 dark:border-dark-600 text-neutral-600 dark:text-gray-300 rounded-2xl font-bold hover:bg-neutral-50 dark:hover:bg-dark-600 transition-all text-sm shadow-sm">
                <ArrowUpDown size={16} />
                <span>Sort</span>
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50/50 dark:bg-dark-900/50 transition-colors">
                  <th className="px-8 py-5 text-[11px] font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-[0.2em] border-b border-neutral-100 dark:border-dark-700">Category</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-[0.2em] border-b border-neutral-100 dark:border-dark-700">Question</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-[0.2em] border-b border-neutral-100 dark:border-dark-700">Answer Preview</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-[0.2em] border-b border-neutral-100 dark:border-dark-700 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-dark-700 transition-colors">
                {paginatedFaqs.length > 0 ? (
                  paginatedFaqs.map((item, idx) => (
                    <motion.tr 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.02 }}
                      key={`${item.category}-${item.q}`}
                      className="group hover:bg-neutral-50/80 dark:hover:bg-dark-700/50 transition-all"
                    >
                      <td className="px-8 py-6">
                        <span className="inline-flex items-center px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-bold uppercase tracking-wider border border-primary-100 dark:border-primary-900/50">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-neutral-900 dark:text-gray-100 font-bold text-sm max-w-xs lg:max-w-md line-clamp-2 leading-relaxed">
                          {item.q}
                        </p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-neutral-500 dark:text-gray-400 text-sm max-w-xs lg:max-w-md line-clamp-2 leading-relaxed italic">
                          "{item.a}"
                        </p>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => setEditingFaq({ ...item, originalQ: item.q })}
                            className="p-2.5 text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-xl transition-all"
                          >
                            <Edit3 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteFaq(item.category, item.q)}
                            className="p-2.5 text-neutral-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <button className="md:hidden p-2 text-neutral-400">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-8 py-20 text-center">
                      <div className="w-20 h-20 bg-neutral-50 dark:bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search size={32} className="text-neutral-300 dark:text-gray-500" />
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900 dark:text-white">No entries found</h3>
                      <p className="text-neutral-500 dark:text-gray-400">Try adjusting your search or filters.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="p-8 border-t border-neutral-100 dark:border-dark-700 flex items-center justify-between">
            <p className="text-sm text-neutral-500 dark:text-gray-400 font-medium">
              Showing <span className="text-neutral-900 dark:text-white font-bold">{paginatedFaqs.length}</span> of <span className="text-neutral-900 dark:text-white font-bold">{filteredFaqs.length}</span> entries
            </p>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2.5 border border-neutral-200 dark:border-dark-700 rounded-xl text-neutral-600 dark:text-gray-400 disabled:opacity-30 hover:bg-neutral-50 dark:hover:bg-dark-700 transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                    currentPage === i + 1 
                    ? 'bg-neutral-950 dark:bg-white text-white dark:text-dark-900 shadow-lg shadow-neutral-200 dark:shadow-none' 
                    : 'text-neutral-500 dark:text-gray-400 hover:bg-neutral-50 dark:hover:bg-dark-700'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2.5 border border-neutral-200 dark:border-dark-700 rounded-xl text-neutral-600 dark:text-gray-400 disabled:opacity-30 hover:bg-neutral-50 dark:hover:bg-dark-700 transition-all"
              >
                <ChevronRightIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Add Entry Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-neutral-950/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-dark-800 rounded-[2.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.3)] border border-neutral-100 dark:border-dark-700 overflow-hidden"
            >
              <div className="p-8 lg:p-12 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">New Knowledge Entry</h3>
                    <p className="text-neutral-500 dark:text-gray-400 font-medium">Add data to your AI's intelligence pool.</p>
                  </div>
                  <button 
                    onClick={() => setIsAdding(false)}
                    className="p-3 bg-neutral-50 dark:bg-dark-700 text-neutral-400 dark:text-gray-500 rounded-2xl hover:bg-neutral-100 dark:hover:bg-dark-600 transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleAddFaq} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-widest ml-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full px-6 py-4 bg-neutral-50 dark:bg-dark-900 border border-neutral-200 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/5 focus:border-primary-600 transition-all font-bold"
                    >
                      <option value="">Select Category</option>
                      {faqs.map(c => (
                        <option key={c.category} value={c.category}>{c.category}</option>
                      ))}
                      <option value="New">Add New Category...</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-widest ml-1">Question</label>
                    <input
                      type="text"
                      placeholder="e.g. What are the admission deadlines?"
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      className="w-full px-6 py-4 bg-neutral-50 dark:bg-dark-900 border border-neutral-200 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/5 focus:border-primary-600 transition-all font-medium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-widest ml-1">AI Answer</label>
                    <textarea
                      rows={5}
                      placeholder="Provide the precise answer the AI should give..."
                      value={newAnswer}
                      onChange={(e) => setNewAnswer(e.target.value)}
                      className="w-full px-6 py-4 bg-neutral-50 dark:bg-dark-900 border border-neutral-200 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/5 focus:border-primary-600 transition-all font-medium resize-none"
                    />
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsAdding(false)}
                      className="flex-1 py-4 bg-neutral-100 dark:bg-dark-700 text-neutral-600 dark:text-gray-300 rounded-2xl font-bold hover:bg-neutral-200 dark:hover:bg-dark-600 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-neutral-950 dark:bg-white text-white dark:text-dark-900 rounded-2xl font-bold shadow-xl shadow-neutral-200 dark:shadow-none hover:bg-neutral-900 dark:hover:bg-gray-100 transition-all flex items-center justify-center space-x-2"
                    >
                      <Save size={18} />
                      <span>Save Entry</span>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Entry Modal */}
      <AnimatePresence>
        {editingFaq && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingFaq(null)}
              className="absolute inset-0 bg-neutral-950/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-dark-800 rounded-[2.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.3)] border border-neutral-100 dark:border-dark-700 overflow-hidden"
            >
              <div className="p-8 lg:p-12 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">Edit Knowledge Entry</h3>
                    <p className="text-neutral-500 dark:text-gray-400 font-medium">Update the AI's training data.</p>
                  </div>
                  <button 
                    onClick={() => setEditingFaq(null)}
                    className="p-3 bg-neutral-50 dark:bg-dark-700 text-neutral-400 dark:text-gray-500 rounded-2xl hover:bg-neutral-100 dark:hover:bg-dark-600 transition-all"
                  >
                    <X size="20" />
                  </button>
                </div>

                <form onSubmit={handleUpdateFaq} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-widest ml-1">Category</label>
                    <input
                      type="text"
                      value={editingFaq.category}
                      disabled
                      className="w-full px-6 py-4 bg-neutral-100 dark:bg-dark-900 border border-neutral-200 dark:border-dark-700 rounded-2xl text-neutral-400 dark:text-gray-500 font-bold cursor-not-allowed"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-widest ml-1">Question</label>
                    <input
                      type="text"
                      value={editingFaq.q}
                      onChange={(e) => setEditingFaq({ ...editingFaq, q: e.target.value })}
                      className="w-full px-6 py-4 bg-neutral-50 dark:bg-dark-900 border border-neutral-200 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/5 focus:border-primary-600 transition-all font-medium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-widest ml-1">AI Answer</label>
                    <textarea
                      rows={5}
                      value={editingFaq.a}
                      onChange={(e) => setEditingFaq({ ...editingFaq, a: e.target.value })}
                      className="w-full px-6 py-4 bg-neutral-50 dark:bg-dark-900 border border-neutral-200 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/5 focus:border-primary-600 transition-all font-medium resize-none"
                    />
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setEditingFaq(null)}
                      className="flex-1 py-4 bg-neutral-100 dark:bg-dark-700 text-neutral-600 dark:text-gray-300 rounded-2xl font-bold hover:bg-neutral-200 dark:hover:bg-dark-600 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-neutral-950 dark:bg-white text-white dark:text-dark-900 rounded-2xl font-bold shadow-xl shadow-neutral-200 dark:shadow-none hover:bg-neutral-900 dark:hover:bg-gray-100 transition-all flex items-center justify-center space-x-2"
                    >
                      <Save size={18} />
                      <span>Update Entry</span>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
