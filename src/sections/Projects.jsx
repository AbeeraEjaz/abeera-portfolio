import { motion } from 'framer-motion';
import { Code, BrainCircuit, Car, ShieldCheck, Cloud } from 'lucide-react';

// Screenshots Import 
import skillbridgeImg from '../assets/images/skillbridge.png';
import dreammentorImg from '../assets/images/dreammentor.png';
import aeroWeatherImg from '../assets/images/aeroweather.png';
import carPredictionImg from '../assets/images/carprediction.png';

const Projects = () => {
  const projectList = [
    {
      title: "SkillBridge AI",
      subtitle: "Autonomous AI Micro-Internship Platform",
      description: "An ed-tech simulation engine using Google Gemini 2.5 Flash to generate enterprise client briefs. Features real-time code audits and issues tamper-proof cloud-verified credentials stored on Supabase.",
      techStack: ["React 19", "Tailwind v4", "Google Gemini API", "Supabase", "Vercel"],
      icon: <ShieldCheck size={24} />,
      color: "bg-purple-50 text-purple-600",
      github: "https://github.com/AbeeraEjaz/skillbridge-ai",
      image: skillbridgeImg,
      featured: true
    },
    {
      title: "Dream Mentor AI",
      subtitle: "Full-Stack AI Career Guidance",
      description: "A full-stack platform using Google Gemini AI to generate personalized learning roadmaps, month-by-month skill tracking, XP systems, and AI-generated interview preparation for career development.",
      techStack: ["React 19", "Node.js", "Google Gemini API", "Tailwind CSS", "Vercel"],
      icon: <BrainCircuit size={24} />,
      color: "bg-blue-50 text-blue-600",
      github: "https://github.com/AbeeraEjaz/dream-mentor-ai",
      image: dreammentorImg,
      featured: false
    },
    {
      title: "Aero Weather",
      subtitle: "Real-Time Weather & Premium Features",
      description: "A modern weather app with real-time data, 7-day forecast, and user authentication. Includes premium AI-powered features like Weather Score (0-100) and personalized Skin & Hair Care tips.",
      techStack: ["React 18", "Tailwind CSS", "Firebase", "OpenWeatherMap API", "Vercel"],
      icon: <Cloud size={24} />,
      color: "bg-cyan-50 text-cyan-600",
      github: "https://github.com/AbeeraEjaz/aero-weather",
      image: aeroWeatherImg,
      featured: false
    },
    {
      title: "Car Price Prediction",
      subtitle: "Machine Learning Regression Model",
      description: "A predictive ML model that estimates car prices based on features like brand, year, and mileage. Built using Linear Regression and Lasso Regression, with detailed data visualization using Matplotlib and Seaborn.",
      techStack: ["Python", "Jupyter", "Scikit-Learn", "Pandas", "Seaborn"],
      icon: <Car size={24} />,
      color: "bg-orange-50 text-orange-600",
      github: "https://github.com/AbeeraEjaz/car-price-prediction",
      image: carPredictionImg,
      featured: false
    }
  ];

  return (
    <section className="py-24 bg-white" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Technical Projects</h2>
          <div className="w-20 h-1 bg-[#3B82F6] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A showcase of my work in AI, Machine Learning, and Software Development. Each project reflects my passion for solving real-world problems.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectList.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-white rounded-2xl border ${project.featured ? 'border-[#1E3A8A] shadow-lg ring-1 ring-[#1E3A8A]/20' : 'border-gray-200 shadow-sm'} overflow-hidden flex flex-col hover:shadow-md transition-shadow relative`}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 bg-[#1E3A8A] text-white text-xs font-bold px-3 py-1 rounded-md z-10 shadow-md">
                  Featured Project
                </div>
              )}

              {/* Screenshot Area (Updated to show full image) */}
              <div className="w-full bg-gray-50 border-b border-gray-100 overflow-hidden relative group p-4 flex items-center justify-center">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-auto max-h-64 object-contain rounded-lg shadow-sm transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-48 text-gray-400">
                    <span className="text-sm font-medium">Screenshot Coming Soon</span>
                  </div>
                )}
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${project.color}`}>
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 leading-tight">{project.title}</h3>
                    <p className="text-xs font-semibold text-[#3B82F6]">{project.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="bg-gray-50 text-gray-600 text-[11px] font-medium px-2 py-1 rounded-md border border-gray-200">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100 mt-auto">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] hover:text-white bg-blue-50 hover:bg-[#1E3A8A] px-4 py-2 rounded-lg transition-colors w-full justify-center"
                  >
                    <Code size={18} /> View Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;