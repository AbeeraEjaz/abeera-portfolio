import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Credentials = () => {
  const certificates = [
    // --- AI & DATA SCIENCE ---
    {
      title: "Foundations of Data Science",
      issuer: "Google (Coursera)",
      date: "Oct 2026",
      category: "AI & Data",
      credentialId: "RV64YJ1AKEVU",
      link: "https://coursera.org/account/accomplishments/verify/RV64YJ1AKEVU"
    },
    {
      title: "AI Fundamentals",
      issuer: "Coursera (Google)",
      date: "Oct 2026",
      category: "AI & Data",
      credentialId: "2b42249c-3855-43c2-ace8-ebd1d0fc8a0f",
      link: "https://www.credly.com/badges/2b42249c-3855-43c2-ace8-ebd1d0fc8a0f"
    },
    {
      title: "AI for Data Analysis",
      issuer: "Google (Coursera)",
      date: "Oct 2026",
      category: "AI & Data",
      credentialId: "7ADW2G548MDZ",
      link: "https://coursera.org/account/accomplishments/verify/7ADW2G548MDZ"
    },
    {
      title: "AI for App Building",
      issuer: "Google (Coursera)",
      date: "Oct 2026",
      category: "AI & Data",
      credentialId: "MY6JZXZ2E2QA",
      link: "https://coursera.org/account/accomplishments/verify/MY6JZXZ2E2QA"
    },
    {
      title: "AI for Research and Insights",
      issuer: "Google (Coursera)",
      date: "Oct 2026",
      category: "AI & Data",
      credentialId: "E9L6VJYCR7X7",
      link: "https://coursera.org/account/accomplishments/verify/E9L6VJYCR7X7"
    },
    {
      title: "AI for Writing and Communicating",
      issuer: "Google (Coursera)",
      date: "Oct 2026",
      category: "AI & Data",
      credentialId: "Z2K8E0F6OIIH",
      link: "https://coursera.org/account/accomplishments/verify/Z2K8E0F6OIIH"
    },
    {
      title: "AI for Brainstorming and Planning",
      issuer: "Google (Coursera)",
      date: "Oct 2026",
      category: "AI & Data",
      credentialId: "97HN5NIWKMOW",
      // Iska direct verification link Coursera par standard format mein hota hai
      link: "https://coursera.org/account/accomplishments/verify/97HN5NIWKMOW" 
    },
    
    // --- REMOTE SENSING ---
    {
      title: "ARSET Online Self-Paced Training",
      issuer: "NASA",
      date: "Nov 2026",
      category: "Remote Sensing",
      credentialId: "3258373639AA",
      // NASA ARSET direct verification needs a code entry, so linking to portal
      link: "https://arset.unhosting.site/admin/tool/certificate/index.php" 
    },

    // --- AI & PROMPT ENGINEERING ---
    {
      title: "One Million AI Prompters",
      issuer: "Dubai Future Foundation",
      date: "Sep 2026",
      category: "Prompt Engineering",
      credentialId: "eA8kbfahYFGd",
      link: "https://omp.dub.ai/certificate/eA8kbfahYFGd"
    },

    // --- WEB & TECH ---
    {
      title: "Web Development Internship",
      issuer: "NovaStackHub",
      date: "Aug 2026",
      category: "Web & Tech",
      credentialId: "NSH-2026-YJN5YF",
      link: "https://apply.novastackhub.com/verify" // Direct verification portal
    },
    {
      title: "WordPress",
      issuer: "DigiSkills.pk",
      date: "Dec 2025",
      category: "Web & Tech",
      credentialId: "PYNSEXKMK",
      link: "https://digiskills.pk/verify"
    },
    {
      title: "Freelancing",
      issuer: "DigiSkills.pk",
      date: "Dec 2025",
      category: "Web & Tech",
      credentialId: "RMJ4YQMK5",
      link: "https://digiskills.pk/verify"
    }
  ];

  return (
    <section className="py-24 bg-[#F8FAFC]" id="credentials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Licenses & Certifications</h2>
          <div className="w-20 h-1 bg-[#3B82F6] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Verified professional learning, technical training, and academic development from global institutions.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col"
            >
              {/* Category Badge */}
              <div className="absolute top-0 right-0 bg-[#1E3A8A] text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg z-10 uppercase tracking-wider">
                {cert.category}
              </div>

              {/* Icon & Title */}
              <div className="flex items-start gap-3 mb-4 mt-2">
                <div className="bg-blue-50 p-2 rounded-lg shadow-sm text-[#1E3A8A] shrink-0">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 leading-tight mb-1">{cert.title}</h3>
                  <p className="text-sm text-gray-600 font-medium">{cert.issuer}</p>
                </div>
              </div>

              {/* ID & Date */}
              <div className="flex items-center justify-between text-xs text-gray-500 mt-auto pt-4 border-t border-gray-100">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-green-500"/> {cert.date}
                </span>
                <span className="font-mono bg-gray-50 px-2 py-1 rounded border border-gray-200">
                  ID: {cert.credentialId}
                </span>
              </div>

              {/* Verification Link */}
              <div className="mt-4">
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full gap-2 bg-gray-50 text-[#1E3A8A] border border-gray-200 hover:bg-[#1E3A8A] hover:text-white py-2 rounded-lg text-sm font-semibold transition-colors"
                >
                  <ShieldCheck size={16} /> Verify Credential
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Credentials;