import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Secondary School Teacher (Maths & Computer Science)",
      organization: "Khan School System",
      type: "Part-time",
      date: "Aug 2024 - Sep 2026",
      location: "Peer Murad, Pakistan",
      icon: <GraduationCap size={24} />,
      color: "bg-blue-50 text-blue-600",
      points: [
        "Delivered academic instruction in Computer Science and Mathematics to Matriculation-level students.",
        "Designed engaging lesson plans and practical exercises tailored to curriculum standards.",
        "Provided dedicated academic mentorship and career counseling for future educational pathways.",
        "Monitored student performance through regular assessments and interactive feedback."
      ]
    },
    {
      role: "Web Development Intern",
      organization: "NOVASTACK HUB",
      type: "Internship",
      date: "Jun 2026 - Jul 2026",
      location: "Remote",
      icon: <Briefcase size={24} />,
      color: "bg-green-50 text-green-600",
      points: [
        "Built web development projects and improved practical development skills.",
        "Used React.js, JavaScript, Git, and GitHub for project development.",
        "Gained hands-on experience through real-world internship tasks and collaborative learning."
      ]
    }
  ];

  return (
    <section className="py-24 bg-white" id="experience">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-[#3B82F6] mx-auto rounded-full mb-6"></div>
        </motion.div>

        <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 space-y-12 pb-8">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              <div className={`absolute -left-6 top-1 w-12 h-12 rounded-full border-4 border-white flex items-center justify-center shadow-sm ${exp.color}`}>
                {exp.icon}
              </div>
              <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                  <span className="text-sm font-semibold text-[#3B82F6] bg-blue-50 px-3 py-1 rounded-full w-fit mt-2 md:mt-0">
                    {exp.date}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 font-medium mb-4">
                  <span>{exp.organization}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-sm">{exp.type}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-sm">{exp.location}</span>
                </div>
                <ul className="space-y-3">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed">
                      <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;