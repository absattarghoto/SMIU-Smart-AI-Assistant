import React from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Target, 
  Zap, 
  Users, 
  MessageSquare, 
  CheckCircle, 
  Star,
  Quote,
  Sparkles,
  ChevronRight,
  Code,
  Globe,
  Award
} from 'lucide-react';
import { Link } from 'react-router-dom';
import asadAli from '../assets/Asad Ali.jpeg';
import raheelAhmed from '../assets/Raheel Ahmed.jpeg';

// --- Components ---

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (isInView) {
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
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// --- Data ---

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Committed to providing the highest quality of digital assistance for SMIU students."
  },
  {
    icon: Globe,
    title: "Accessibility",
    description: "Ensuring university information is available to everyone, everywhere, at any time."
  },
  {
    icon: Code,
    title: "Innovation",
    description: "Leveraging state-of-the-art AI technology to transform campus support."
  }
];

const team = [
  {
    name: "Asad Ali",
    role: "Lead Developer",
    desc: "AI Integration & Frontend Architecture",
    image: asadAli
  },
  {
    name: "Raheel Ahmed",
    role: "Project Mentor",
    desc: "Academic Guidance & Strategic Oversight",
    image: raheelAhmed
  },
  {
    name: "Shahmeer Hader",
    role: "UX Researcher",
    desc: "User Experience & Student Feedback Analysis",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  }
];

const stats = [
  { label: "Active Students", value: 5000, suffix: "+", icon: Users },
  { label: "Queries Solved", value: 25000, suffix: "+", icon: MessageSquare },
  { label: "AI Accuracy", value: 98, suffix: "%", icon: Zap },
  { label: "Student Rating", value: 4.9, suffix: "/5", icon: Star }
];

const testimonials = [
  {
    text: "The AI assistant made my admission process so much smoother. I got all my answers instantly!",
    author: "Fatima Zehra",
    role: "Freshman Student",
    rating: 5
  },
  {
    text: "Finally, a way to get fee information without standing in long queues at the accounts office.",
    author: "Bilal Khan",
    role: "CS Senior",
    rating: 5
  },
  {
    text: "The voice feature is a game-changer. It's like having a personal counselor in my pocket.",
    author: "Zainab Ali",
    role: "Software Engineering Student",
    rating: 5
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 text-gray-900 dark:text-gray-100 selection:bg-blue-500/30 overflow-hidden transition-colors duration-300">
      {/* --- HERO SECTION --- */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
        <div className="absolute inset-0 z-0">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="h-full w-full"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-40"
              style={{ backgroundImage: `url("https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1920")` }}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 dark:from-black/70 via-black/10 dark:via-black/40 to-white dark:to-dark-900 transition-colors duration-500" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-6 py-2 rounded-full bg-blue-600/10 dark:bg-blue-600/20 backdrop-blur-md border border-blue-400/20 dark:border-blue-400/30 text-blue-600 dark:text-blue-300 font-semibold text-sm mb-4"
            >
              <Sparkles size={16} className="animate-pulse" />
              <span>Redefining Campus Support</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-gray-900 dark:text-white leading-tight">
              The Future of <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
                SMIU Intelligence
              </span>
            </h1>
            
            <p className="text-lg md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-medium leading-relaxed px-4">
              Empowering the Sindh Madressatul Islam University community with next-gen AI assistance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MISSION SECTION --- */}
      <section className="py-20 sm:py-32 px-4 bg-white dark:bg-dark-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 sm:space-y-8"
            >
              <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold tracking-wider uppercase text-sm">
                <Target size={20} /> Our Mission
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black leading-tight text-gray-900 dark:text-white">
                Bridging Information <br /> 
                <span className="text-blue-600 dark:text-blue-400">With Technology</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
                The SMIU Smart AI Assistant was created to solve a fundamental problem: the time-consuming process of accessing university information. We've built a platform that understands student needs and provides instant solutions.
              </p>
              <div className="space-y-3 sm:space-y-4">
                {['24/7 Availability', 'Instant Multi-topic Support', 'Verified Official Data'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-semibold text-base sm:text-lg">
                    <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <CheckCircle size={16} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[40px] blur-3xl opacity-20" />
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" 
                alt="Students collaborating" 
                className="relative rounded-[32px] shadow-2xl w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-24 bg-gray-50 dark:bg-dark-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white dark:bg-dark-700 rounded-[32px] shadow-xl shadow-gray-200/50 dark:shadow-none text-center space-y-2 border border-gray-100 dark:border-dark-600 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={24} />
                </div>
                <div className="text-4xl font-black text-gray-900 dark:text-white">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-[10px]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CORE VALUES --- */}
      <section className="py-32 px-4 bg-white dark:bg-dark-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">Our Core Values</h2>
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">The principles that drive our innovation and commitment to SMIU students.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-gray-50 dark:bg-dark-800 rounded-[32px] border border-gray-100 dark:border-dark-700 hover:bg-white dark:hover:bg-dark-700 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <value.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{value.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TEAM SECTION --- */}
      <section className="py-32 px-4 bg-gray-50 dark:bg-dark-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">Meet the Visionaries</h2>
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">The dedicated team behind the SMIU Smart AI Assistant project.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative mb-6 sm:mb-8">
                  <div className="absolute inset-0 bg-blue-600 rounded-[2.5rem] sm:rounded-[40px] rotate-3 sm:rotate-6 group-hover:rotate-6 sm:group-hover:rotate-12 transition-transform duration-500 opacity-10" />
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    loading="lazy"
                    className="relative w-full h-64 sm:h-80 object-cover rounded-[2rem] sm:rounded-[32px] shadow-2xl transition-transform duration-500 group-hover:-translate-y-4" 
                  />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">{member.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest text-xs">{member.role}</p>
                  <p className="text-gray-500 dark:text-gray-400 font-medium text-sm sm:text-base">{member.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-32 px-4 bg-white dark:bg-dark-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">Student Stories</h2>
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Real experiences from SMIU students using our AI technology.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-gray-50 dark:bg-dark-800 rounded-[32px] border border-gray-100 dark:border-dark-700 relative group hover:bg-white dark:hover:bg-dark-700 hover:shadow-2xl transition-all duration-300"
              >
                <Quote className="absolute top-8 right-8 text-blue-600/10 group-hover:text-blue-600/20 transition-colors" size={48} />
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 italic group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {t.author[0]}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">{t.author}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 px-4 bg-white dark:bg-dark-900 transition-colors duration-300">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-blue-600 rounded-[2.5rem] sm:rounded-[48px] p-8 sm:p-16 md:p-24 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black">Ready to experience the future?</h2>
              <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto font-medium">Join thousands of SMIU students who are already using our AI assistant to navigate their university life.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <Link 
                  to="/" 
                  className="w-full sm:w-auto px-8 py-4 sm:px-10 sm:py-5 bg-white text-blue-600 rounded-2xl font-black text-lg sm:text-xl shadow-2xl hover:scale-105 transition-transform flex items-center justify-center gap-3"
                >
                  <MessageSquare /> Start Chatting
                </Link>
                <Link 
                  to="/faq" 
                  className="w-full sm:w-auto px-8 py-4 sm:px-10 sm:py-5 bg-blue-700 text-white rounded-2xl font-black text-lg sm:text-xl border border-blue-500 hover:bg-blue-800 transition-colors flex items-center justify-center gap-3"
                >
                  Get Support <ChevronRight />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="pb-12 text-center text-gray-400 font-medium">
        © {new Date().getFullYear()} SMIU Smart AI Assistant. All Rights Reserved.
      </div>
    </div>
  );
}
