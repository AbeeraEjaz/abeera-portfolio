import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Globe, Database, Layout } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code2 size={24} />,
      color: "bg-blue-50 text-blue-600",
      skills: ["Python", "JavaScript", "HTML/CSS", "SQL"]
    },
    {
      title: "AI & Machine Learning",
      icon: <BrainCircuit size={24} />,
      color: "bg-purple-50 text-purple-600",
      skills: ["Scikit-Learn", "Random Forest", "XGBoost", "Explainable AI (SHAP)", "Regression Models"]
    },
    {
      title: "Geospatial & Remote Sensing",
      icon: <Globe size={24} />,
      color: "bg-green-50 text-green-600",
      skills: ["Sentinel-2 Imagery", "NDVI Analysis", "GIS Data", "Earth Observation"]
    },
    {
      title: "Web Development",
      icon: <Layout size={24} />,
      color: "bg-orange-50 text-orange-600",
      skills: ["React.js", "Node.js", "Tailwind CSS", "Vite", "MERN Stack"]
    },
    {
      title: "Data & Analysis",
      icon: <Database size={24} />,
      color: "bg-indigo-50 text-indigo-600",
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "World Bank API"]
    }
  ];

  return (
    <section className="py-24 bg-white" id="skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Technical Expertise</h2>
          <div className="w-20 h-1 bg-[#3B82F6] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical skill set, built through academic research and practical software development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium shadow-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;