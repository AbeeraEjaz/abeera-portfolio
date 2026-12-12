import { motion } from 'framer-motion';
import { Brain, Satellite, Leaf } from 'lucide-react';

const About = () => {
  return (
    <section className="py-24 bg-[#F8FAFC] relative overflow-hidden" id="about">
      
      {/* Background decoration to fix the "boring" look */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-1/2 -left-40 w-72 h-72 bg-green-50 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE: Text & Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-6">
              My Research Perspective
            </h2>
            <div className="w-20 h-1 bg-green-500 rounded-full mb-8"></div>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              My interest goes beyond software development. I explore how satellite imagery, environmental datasets, and machine learning can help us better understand the world around us.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Through <strong className="text-[#1E3A8A]">AgriScope</strong>, a project that began as my Final Year Project, I have worked with Sentinel-2 imagery, NDVI-based vegetation analysis, and agricultural data to explore smarter irrigation planning for water-stressed regions.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              I am also interested in AI-driven socio-economic research, using data and predictive modeling to explore development challenges.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {['Machine Learning', 'Sentinel-2', 'NDVI', 'Earth Data', 'Geospatial AI', 'Sustainability'].map((tag, index) => (
                <span key={index} className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-full text-sm font-medium shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE: Beautiful Cards (Replacing the basic boxes) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-sm font-bold text-gray-400 tracking-widest uppercase mb-6">
              What Drives My Work
            </h3>

            {/* Card 1: AI */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                <Brain size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Artificial Intelligence</h4>
                <p className="text-gray-500 text-sm">Exploring machine learning and intelligent systems to transform complex data into meaningful insights.</p>
              </div>
            </div>

            {/* Card 2: Earth Observation */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                <Satellite size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Earth Observation</h4>
                <p className="text-gray-500 text-sm">Working with satellite-derived data, Sentinel-2 imagery, NDVI and vegetation monitoring.</p>
              </div>
            </div>

            {/* Card 3: Sustainability */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                <Leaf size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Sustainable Innovation</h4>
                <p className="text-gray-500 text-sm">Applying technology to challenges in agriculture, water management, and climate action.</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;