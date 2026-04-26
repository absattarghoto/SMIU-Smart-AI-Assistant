import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Globe, Share2, Info, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-24 pb-20 bg-white dark:bg-dark-900 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <section className="px-4 py-12 sm:py-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-24 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center space-x-2 px-6 py-2 rounded-full bg-primary-600/10 dark:bg-primary-400/10 border border-primary-600/20 dark:border-primary-400/20 text-primary-600 dark:text-primary-400 font-bold text-sm mb-2 sm:mb-4"
            >
              <Info size={16} />
              <span>Contact Our Team</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl lg:text-7xl font-black text-gray-900 dark:text-white tracking-tight"
            >
              Get In <span className="text-gradient">Touch</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed px-4"
            >
              Have questions about the AI Assistant or university services? Our team is dedicated to providing you with the support you need.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/80 dark:bg-dark-800/80 backdrop-blur-xl p-6 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 dark:border-dark-700 shadow-2xl shadow-gray-200/50 dark:shadow-none space-y-8 sm:space-y-10 transition-all duration-300"
              >
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">University Info</h3>
                  <p className="text-gray-500 dark:text-gray-400 font-medium text-xs sm:text-sm">Official contact details for SMIU</p>
                </div>

                <div className="space-y-6 sm:space-y-8">
                  {[
                    { icon: MapPin, color: 'blue', title: 'Visit Us', desc: 'Aiwan-e-Tijarat Road, Karachi, Pakistan' },
                    { icon: Phone, color: 'purple', title: 'Call Us', desc: '+92 3033322191' },
                    { icon: Mail, color: 'pink', title: 'Email Us', desc: 'asadaliaeiou786@gmailcom' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-4 sm:space-x-5 group">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-${item.color}-50 dark:bg-${item.color}-900/20 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-sm`}>
                        <item.icon className={`text-${item.color}-600 dark:text-${item.color}-400 w-6 h-6 sm:w-7 sm:h-7`} />
                      </div>
                      <div className="pt-1">
                        <p className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">{item.title}</p>
                        <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed text-sm sm:text-base">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-8 sm:pt-10 border-t border-gray-100 dark:border-dark-700">
                  <p className="font-black text-gray-900 dark:text-white mb-4 sm:mb-6 uppercase tracking-widest text-[10px] sm:text-xs">Official Links</p>
                  <div className="flex flex-wrap gap-3 sm:gap-4">
                    {[Globe, Share2, Info, MessageSquare].map((Icon, i) => (
                      <motion.a
                        key={i}
                        href="#"
                        whileHover={{ y: -5, scale: 1.1 }}
                        className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-50 dark:bg-dark-700/50 rounded-2xl flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-primary-600 dark:hover:bg-primary-500 hover:text-white dark:hover:text-white transition-all duration-300 shadow-sm border border-transparent hover:border-primary-400"
                      >
                        <Icon size={20} className="sm:size-[22px]" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/80 dark:bg-dark-800/80 backdrop-blur-xl p-6 sm:p-10 lg:p-14 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 dark:border-dark-700 shadow-2xl shadow-gray-200/50 dark:shadow-none transition-all duration-300"
              >
                <form className="space-y-6 sm:space-y-8">
                  <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] sm:text-sm font-black text-gray-900 dark:text-gray-200 uppercase tracking-widest ml-1">Full Name</label>
                      <input
                        type="text"
                        placeholder="Asad Ali"
                        className="w-full px-6 sm:px-8 py-4 sm:py-5 bg-gray-50 dark:bg-dark-900/50 border border-gray-100 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/10 focus:border-primary-600 dark:focus:border-primary-500 focus:bg-white dark:focus:bg-dark-900 transition-all duration-300 font-medium placeholder:text-gray-400 dark:placeholder:text-gray-600"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] sm:text-sm font-black text-gray-900 dark:text-gray-200 uppercase tracking-widest ml-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="asadali@example.com"
                        className="w-full px-6 sm:px-8 py-4 sm:py-5 bg-gray-50 dark:bg-dark-900/50 border border-gray-100 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/10 focus:border-primary-600 dark:focus:border-primary-500 focus:bg-white dark:focus:bg-dark-900 transition-all duration-300 font-medium placeholder:text-gray-400 dark:placeholder:text-gray-600"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] sm:text-sm font-black text-gray-900 dark:text-gray-200 uppercase tracking-widest ml-1">Subject</label>
                    <input
                      type="text"
                      placeholder="How can we help?"
                      className="w-full px-6 sm:px-8 py-4 sm:py-5 bg-gray-50 dark:bg-dark-900/50 border border-gray-100 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/10 focus:border-primary-600 dark:focus:border-primary-500 focus:bg-white dark:focus:bg-dark-900 transition-all duration-300 font-medium placeholder:text-gray-400 dark:placeholder:text-gray-600"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] sm:text-sm font-black text-gray-900 dark:text-gray-200 uppercase tracking-widest ml-1">Message</label>
                    <textarea
                      rows={6}
                      placeholder="Write your message here..."
                      className="w-full px-6 sm:px-8 py-4 sm:py-5 bg-gray-50 dark:bg-dark-900/50 border border-gray-100 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/10 focus:border-primary-600 dark:focus:border-primary-500 focus:bg-white dark:focus:bg-dark-900 transition-all duration-300 resize-none font-medium placeholder:text-gray-400 dark:placeholder:text-gray-600"
                    ></textarea>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-5 sm:py-6 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-2xl font-black text-lg sm:text-xl shadow-2xl shadow-primary-500/30 flex items-center justify-center space-x-3 sm:space-x-4 group"
                  >
                    <span>Send Message</span>
                    <Send size={20} className="sm:size-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 sm:mt-20 rounded-[2rem] sm:rounded-[40px] overflow-hidden border border-gray-100 dark:border-dark-700 shadow-2xl relative h-[300px] sm:h-[400px] lg:h-[500px] group"
          >
            <iframe
              src="https://maps.google.com/maps?q=Sindh%20Madressatul%20Islam%20University&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[0.2] contrast-[1.1] dark:invert-[0.9] dark:hue-rotate-180 dark:brightness-[0.8] dark:contrast-[1.2] transition-all duration-700 group-hover:grayscale-0 dark:group-hover:brightness-100"
            ></iframe>
            
            {/* Map Decorative Overlay */}
            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 dark:ring-white/5 rounded-[40px]" />
            
            {/* Overlay Info Card */}
            <div className="absolute bottom-8 left-8 right-8 md:right-auto bg-white/95 dark:bg-dark-800/95 backdrop-blur-xl p-8 rounded-[2rem] border border-white/20 dark:border-white/10 shadow-2xl max-w-sm transition-all duration-300 transform translate-y-0 group-hover:-translate-y-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-600/20">
                  <MapPin className="text-white w-5 h-5" />
                </div>
                <h4 className="text-xl font-black text-gray-900 dark:text-white">SMIU Main Campus</h4>
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium mb-6 leading-relaxed">
                Aiwan-e-Tijarat Road, Karachi, Pakistan. Our historic campus is located in the heart of the city's business district.
              </p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Sindh+Madressatul+Islam+University" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-dark-900 rounded-xl font-bold gap-2 hover:bg-primary-600 dark:hover:bg-primary-400 dark:hover:text-white transition-all shadow-lg"
              >
                <span>Get Directions</span>
                <Send size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
