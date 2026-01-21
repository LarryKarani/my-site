import { motion } from 'framer-motion';
import { Download, ArrowRight, Smartphone, Code, Globe, User } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-100 rounded-full filter blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-cyan-100 rounded-full filter blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-medium text-sm mb-6 border border-blue-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Available for new projects
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight tracking-tight">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Larry Kubende</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-medium text-slate-700 mb-6">
              Senior Software Engineer
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              7+ years of experience building scalable web and mobile applications with <span className="font-semibold text-slate-900">React</span>, <span className="font-semibold text-slate-900">React Native</span>, and modern web technologies. Delivering high-impact solutions for fintech and gaming.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="/assets/Larry_Kubende_CV.pdf"
                download
                className="px-8 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30 flex items-center gap-2"
              >
                <Download size={20} />
                Download CV
              </a>
              <a 
                href="#projects"
                className="px-8 py-3 bg-white text-slate-700 border border-slate-200 rounded-full font-medium hover:bg-slate-50 transition-all transform hover:scale-105 flex items-center gap-2"
              >
                View Work <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative hidden lg:block"
          >
             <div className="relative">
                {/* Abstract visualization of tech stack */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-full filter blur-3xl"></div>
                
                <div className="grid grid-cols-2 gap-6 relative">
                   <div className="space-y-6 transform translate-y-8">
                      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                           <Smartphone size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900">mobile First</h3>
                        <p className="text-sm text-slate-500 mt-1">React Native & iOS/Android</p>
                      </div>

                      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                        <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-600 mb-4">
                           <Code size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900">Clean Code</h3>
                        <p className="text-sm text-slate-500 mt-1">TypeScript & Modern JS</p>
                      </div>
                   </div>

                   <div className="space-y-6">
                      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
                           <Globe size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900">Web Apps</h3>
                        <p className="text-sm text-slate-500 mt-1">React, Next.js & Vite</p>
                      </div>
                      
                      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                        <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-4">
                           <User size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900">User Centric</h3>
                        <p className="text-sm text-slate-500 mt-1">High-impact UX/UI</p>
                      </div>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
