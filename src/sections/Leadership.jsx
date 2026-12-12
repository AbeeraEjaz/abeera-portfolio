import { motion } from 'framer-motion';
import { Users, Globe, Award, CheckCircle2, ExternalLink } from 'lucide-react';

const Leadership = () => {
  const leadershipList = [
    {
      role: "Student Executive Member (CSR Society)",
      organization: "Pathways Global Education & COMSATS",
      date: "Jan 2025 - Feb 2026",
      icon: <Users size={24} />,
      color: "bg-purple-50 text-purple-600",
      points: [
        "Guided students regarding higher education, career pathways, and study abroad opportunities.",
        "Assisted in organizing awareness sessions and student engagement activities.",
        "Strengthened communication, teamwork, leadership, and event coordination skills."
      ]
    },
    {
      role: "Aspire Leaders Program - Cohort 4, 2026",
      organization: "Aspire Institute (Co-founded by Harvard Professors)",
      date: "2026",
      icon: <Award size={24} />,
      color: "bg-blue-50 text-blue-600",
      points: [
        "Selected for a global leadership program empowering emerging leaders worldwide.",
        "Strengthened critical thinking, communication, and social impact understanding.",
        "Collaborated with a global cohort of young changemakers to refine leadership skills."
      ]
    },
    {
      role: "Planetary Leaders Academy",
      organization: "One Young World",
      date: "2026",
      icon: <Globe size={24} />,
      color: "bg-green-50 text-green-600",
      points: [
        "Completed masterclass on Global and Planetary Security: Prevent and Reduce Risks from Existential Threats.",
        "Developed cross-disciplinary approaches to address polycrisis challenges.",
        "Engaged with global ambassadors to understand frontline impact."
      ],
      // YAHAN TUMHARA CREDLY LINK HAI
      link: "https://www.credly.com/badges/9cb1d475-8ae0-4bbc-9f52-d9f16010f721/linked_in_profile", 
      linkText: "View Verified Badge on Credly"
    }
  ];

  return (
    <section className="py-24 bg-[#F8FAFC]" id="leadership">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Leadership & Global Programs</h2>
          <div className="w-20 h-1 bg-[#3B82F6] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Demonstrating commitment to social impact, youth empowerment, and global leadership.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leadershipList.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.role}</h3>
                  <p className="text-sm text-[#3B82F6] font-medium">{item.organization}</p>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>
              </div>
              <ul className="space-y-2 mb-4 flex-grow">
                {item.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600 text-sm leading-relaxed">
                    <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {item.link && (
                <div className="mt-auto pt-4 border-t border-gray-100">
                  <a 
                    href={item.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] hover:underline"
                  >
                    {item.linkText} <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;