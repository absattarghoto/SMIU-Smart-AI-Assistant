import { motion } from 'framer-motion';
import { 
  Bot, 
  Sparkles, 
  MessageCircle, 
  Zap, 
  Users, 
  GraduationCap, 
  ChevronRight, 
  Search,
  CheckCircle2,
  BookOpen,
  Calendar,
  CreditCard,
  UserPlus,
  Quote
} from 'lucide-react';
import { useEffect, useState } from 'react';
import FeatureCard from '../components/FeatureCard';
import backgroundVideo from '../assets/background_fyp_vidio.mp4';

// --- Components ---

const AnimatedCounter = ({ value, label, suffix = "" }: { value: number, label: string, suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center p-8 bg-white dark:bg-dark-800 rounded-3xl border border-gray-100 dark:border-dark-700 shadow-sm hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500"
    >
      <div className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600 mb-3">
        {count}{suffix}
      </div>
      <div className="text-gray-500 dark:text-gray-400 font-semibold tracking-wide uppercase text-xs">{label}</div>
    </motion.div>
  );
};

// --- Data ---

const features = [
  {
    icon: Sparkles,
    title: 'AI Powered Chatbot',
    description: 'Get intelligent, context-aware answers to all your university queries instantly.',
  },
  {
    icon: Zap,
    title: 'Instant Responses',
    description: 'No more waiting for emails. Get real-time responses to admission and fee questions.',
  },
  {
    icon: Bot,
    title: 'Voice Interaction Ready',
    description: 'Talk to our AI assistant naturally with built-in voice recognition capabilities.',
  },
  {
    icon: Users,
    title: 'Smart Student Support',
    description: 'Designed specifically for SMIU students with a simple, intuitive interface.',
  },
];

const steps = [
  {
    icon: Search,
    title: 'Ask your question',
    description: 'Type or speak your query about admissions, fees, or programs.',
  },
  {
    icon: Zap,
    title: 'AI processes instantly',
    description: 'Our smart engine analyzes your request using university data.',
  },
  {
    icon: CheckCircle2,
    title: 'Get accurate response',
    description: 'Receive accurate, helpful information in seconds.',
  },
];

const useCases = [
  { icon: UserPlus, title: 'Admission Queries', description: 'Deadlines, requirements, and process' },
  { icon: CreditCard, title: 'Fee Structure Info', description: 'Semester fees, scholarships, and payments' },
  { icon: Calendar, title: 'Exam Updates', description: 'Schedules, results, and notifications' },
  { icon: BookOpen, title: 'Program Guidance', description: 'Department info and course details' },
];

const testimonials = [
  {
    name: "Ahmed Khan",
    role: "Computer Science Student",
    content: "This chatbot saved my time! I got all my admission info in seconds without visiting the campus.",
    avatar: "https://i.pravatar.cc/100?img=11"
  },
  {
    name: "Sara Ahmed",
    role: "BBA Student",
    content: "Very helpful for admissions info and fee structure details. Highly recommended for new students!",
    avatar: "https://i.pravatar.cc/100?img=5"
  },
  {
    name: "Zainab Ali",
    role: "Software Engineering Student",
    content: "The voice interaction feature is amazing. It feels like talking to a real counselor.",
    avatar: "https://i.pravatar.cc/100?img=9"
  }
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-dark-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            style={{ scale: 1 }}
            animate={{ scale: 1.05 }}
            transition={{ 
              duration: 10, 
              repeat: Infinity, 
              repeatType: "reverse", 
              ease: "linear" 
            }}
            className="h-full w-full"
          >
            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden bg-gray-900">
              {/* Fallback Image if Video Fails */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-50"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920")' }}
              />
              <video
                className="absolute w-full h-full object-cover pointer-events-none hidden md:block"
                src={backgroundVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920"
              />
            </div>
          </motion.div>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40 dark:bg-black/70 backdrop-blur-[1px] dark:backdrop-blur-[2px] transition-all duration-500" />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 dark:via-black/40 to-white dark:to-dark-900 transition-colors duration-500" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-6 py-2 rounded-full bg-primary-600/20 backdrop-blur-md border border-primary-400/30 text-primary-200 font-semibold text-sm mb-4"
            >
              <Sparkles size={16} className="animate-pulse" />
              <span>SMIU's Official AI Assistant</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tighter">
              SMIU Smart <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-300">
                AI Assistant
              </span>
            </h1>
            
            <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto font-medium tracking-wide px-4">
              Your 24/7 AI-powered university support system
            </p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-8 sm:pt-12 px-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(100, 145, 255, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-[2rem] font-bold text-lg sm:text-xl shadow-2xl flex items-center justify-center space-x-3 sm:space-x-4 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
                <span>Start Chat</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-white/5 backdrop-blur-md border border-white/20 text-white rounded-[2rem] font-bold text-lg sm:text-xl flex items-center justify-center space-x-3 sm:space-x-4 hover:border-white/40 transition-all duration-300"
              >
                <span>Explore Features</span>
                <ChevronRight size={24} />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-dark-900 transition-colors duration-300 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedCounter value={24} suffix="/7" label="Availability" />
            <AnimatedCounter value={1000} suffix="+" label="Queries Answered" />
            <AnimatedCounter value={100} suffix="ms" label="Response Time" />
            <AnimatedCounter value={5000} suffix="+" label="Student Users" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-4 bg-gray-50/50 dark:bg-dark-800/50 relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white">Next-Gen Support</h2>
            <p className="text-gray-500 dark:text-gray-400 text-xl font-medium">
              Experience the future of student support with our state-of-the-art AI technology.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 px-4 bg-white dark:bg-dark-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white">How It Works</h2>
            <p className="text-gray-500 dark:text-gray-400 text-xl font-medium">Get your answers in three simple steps</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary-100 dark:from-primary-900/20 via-primary-400 to-primary-100 dark:to-primary-900/20 -translate-y-1/2 z-0" />
            
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative z-10 bg-white dark:bg-dark-800 p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3rem] border border-gray-100 dark:border-dark-700 shadow-xl text-center group hover:border-primary-500 transition-all duration-500"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-[1.5rem] sm:rounded-[2rem] flex items-center justify-center mx-auto mb-8 sm:mb-10 text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl shadow-primary-500/20">
                  <step.icon size={40} className="sm:size-12" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-dark-900 dark:text-white mb-4 sm:mb-6 tracking-tight">{step.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-lg sm:text-xl leading-relaxed font-medium">{step.description}</p>
                <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-12 h-12 sm:w-16 sm:h-16 bg-white dark:bg-dark-700 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 text-xl sm:text-2xl font-black border-4 sm:border-8 border-gray-50 dark:border-dark-900 shadow-2xl transition-colors duration-300">
                  {i + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-32 px-4 bg-gray-900 dark:bg-black text-white overflow-hidden relative transition-colors duration-300">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-6xl font-black mb-6">Real-World <br />Application</h2>
                <p className="text-gray-400 text-xl leading-relaxed">
                  Our AI assistant is trained on extensive university data to provide precise help across multiple domains.
                </p>
              </motion.div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {useCases.map((useCase, i) => (
                  <motion.div
                    key={useCase.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] hover:bg-white/10 hover:border-primary-500/50 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-500 transition-all duration-300">
                      <useCase.icon className="text-primary-400 group-hover:text-white transition-colors" size={24} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 tracking-tight">{useCase.title}</h3>
                    <p className="text-gray-400 text-lg leading-relaxed">{useCase.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 p-4 bg-white/5 backdrop-blur-2xl rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
                  alt="AI Chatbot Preview"
                  className="rounded-[2.5rem] w-full h-auto opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 dark:from-black via-transparent to-transparent transition-colors duration-300" />
              </div>
              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-10 -right-10 z-20 bg-blue-600 p-8 rounded-3xl shadow-2xl border border-blue-400 flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <GraduationCap className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Fall 2026</p>
                  <p className="text-xs text-blue-100">Admissions Open</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-4 bg-white dark:bg-dark-900 overflow-hidden relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight">Voices of SMIU</h2>
            <p className="text-gray-500 dark:text-gray-400 text-xl font-medium">Hear from students who are already using our AI assistant.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-gray-50 dark:bg-dark-800 rounded-[2.5rem] border border-gray-100 dark:border-dark-700 hover:bg-white dark:hover:bg-dark-700 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 group relative"
              >
                <Quote className="absolute top-8 right-8 text-primary-500/10 group-hover:text-primary-500/20 transition-colors" size={60} />
                <div className="relative z-10">
                  <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8 italic group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">"{testimonial.content}"</p>
                  <div className="flex items-center space-x-4">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-2xl object-cover ring-4 ring-white dark:ring-dark-900 shadow-lg transition-all duration-300" />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">{testimonial.name}</h4>
                      <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-4 bg-white dark:bg-dark-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 p-8 sm:p-16 md:p-24 text-center text-white"
          >
            {/* Animated Background Blobs */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                x: [0, 50, 0],
                y: [0, -30, 0]
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-white/10 blur-[100px] rounded-full"
            />
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                x: [0, -50, 0],
                y: [0, 30, 0]
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-purple-400/10 blur-[100px] rounded-full"
            />

            <div className="relative z-10 max-w-3xl mx-auto space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black leading-tight">
                Start using SMIU AI Assistant today
              </h2>
              <p className="text-lg sm:text-xl text-blue-100/80 font-medium">
                Join thousands of students and get instant support for all your university needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ 
                    boxShadow: ["0 0 0px rgba(255,255,255,0)", "0 0 20px rgba(255,255,255,0.4)", "0 0 0px rgba(255,255,255,0)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-full sm:w-auto px-10 py-4 sm:px-12 sm:py-5 bg-white text-blue-600 rounded-2xl font-black text-lg sm:text-xl shadow-2xl flex items-center justify-center space-x-3"
                >
                  <MessageCircle size={24} />
                  <span>Open Chatbot</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}