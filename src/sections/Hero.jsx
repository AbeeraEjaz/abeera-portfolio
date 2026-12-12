import { motion } from 'framer-motion';
import { Mail, FileText } from 'lucide-react';
import agriHeroImg from '../assets/images/agri-hero.jpg';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-white overflow-hidden relative" id="home">
      
      {/* Soft Blue Gradient Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* LEFT SIDE: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#1E3A8A] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#1E3A8A] animate-pulse"></span>
              Available for Research & Opportunities
            </div>

            {/* Name & Title */}
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4 leading-tight">
              Hi, I'm <br />
              <span className="text-[#1E3A8A]">Abeera Ejaz</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-6">
  Computer Science Student | AI/ML & Geospatial Research Enthusiast
</h2>

            {/* Updated Paragraph */}
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              I am a final-year Computer Science student at <strong className="text-gray-900">COMSATS University Islamabad</strong>, exploring the intersection of <strong className="text-gray-900">Artificial Intelligence, Machine Learning, Software Development,</strong> and <strong className="text-gray-900">Geospatial Research.</strong> I am passionate about building intelligent, data-driven solutions that address real-world challenges and contribute to sustainable development.
            </p>

            {/* CTA Button - Green */}
            <div className="mb-6">
              <a 
                href="#research" 
                style={{ backgroundColor: '#059669', color: 'white' }}
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-lg shadow-lg transition-transform hover:scale-105"
              >
                Explore My Research
              </a>
            </div>

            {/* CV Link - Text style */}
            <div className="mb-10">
              <a 
                href="/Abeera_Ejaz_CV.pdf" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#1E3A8A] font-semibold hover:underline"
              >
                <FileText size={20} /> Download Curriculum Vitae (PDF)
              </a>
            </div>

            {/* Social Links - Added flex-wrap for mobile */}
            <div className="flex items-center gap-4 flex-wrap">
              <a 
                href="https://www.linkedin.com/in/abeera-ejaz-0b287a316/" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-2 px-4 py-2 bg-[#0077b5]/10 text-[#0077b5] rounded-lg font-semibold hover:bg-[#0077b5] hover:text-white transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                LinkedIn
              </a>
              <a 
                href="https://github.com/AbeeraEjaz" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-2 px-4 py-2 bg-gray-800/10 text-gray-800 rounded-lg font-semibold hover:bg-gray-800 hover:text-white transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=abeeraavan@gmail.com" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-500 rounded-lg font-semibold hover:bg-red-500 hover:text-white transition-all"
              >
                <Mail size={18} /> Email
              </a>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Real Earth Observation Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:flex justify-center items-center"
          >
            <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gray-100">
              <img 
                src={agriHeroImg} 
                alt="Satellite Agricultural Monitoring" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/30 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-xs font-mono text-[#1E3A8A] shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Sentinel-2 Imagery Processing
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;