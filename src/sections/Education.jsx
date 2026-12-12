
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  BookOpen,
  CalendarDays,
  MapPin
} from 'lucide-react';

const coursework = [
  'Artificial Intelligence',
  'Machine Learning',
  'Data Structures & Algorithms',
  'Database Systems',
];

const interests = [
  'Remote Sensing',
  'Earth Observation',
  'Geospatial Intelligence',
  'AI for Sustainability',
];

const Education = () => {
  return (
    <section className="py-24 lg:py-32 bg-white" id="education">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.2em]
            font-semibold text-navy-light">
            Academic Background
          </span>

          <h2 className="text-4xl md:text-5xl font-bold
            text-navy mt-4 mb-5">
            Education & Learning
          </h2>

          <div className="w-20 h-1 bg-navy-light
            mx-auto rounded-full" />

          <p className="text-gray-500 mt-6 max-w-2xl mx-auto">
            Building a strong foundation in computer science
            while exploring intelligent technologies and
            data-driven research.
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="border border-gray-200 rounded-3xl
            p-7 md:p-10 shadow-sm hover:shadow-lg
            transition-shadow duration-300">

            {/* University */}
            <div className="flex flex-col md:flex-row
              justify-between gap-6 mb-10">

              <div className="flex gap-5 items-start">
                <div className="bg-blue-50 p-4 rounded-2xl
                  text-navy-light shrink-0">
                  <GraduationCap size={34} />
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest
                    font-semibold text-navy-light">
                    Bachelor's Degree
                  </span>

                  <h3 className="text-2xl md:text-3xl
                    font-bold text-navy mt-2">
                    BS Computer Science
                  </h3>

                  <p className="text-gray-700 font-medium mt-2">
                    COMSATS University Islamabad
                  </p>

                  <div className="flex items-center gap-2
                    text-gray-500 text-sm mt-3">
                    <MapPin size={16} />
                    Vehari Campus, Pakistan
                  </div>
                </div>
              </div>

              <div className="md:text-right">
                <span className="inline-flex items-center gap-2
                  bg-blue-50 text-navy-light px-4 py-2
                  rounded-full text-sm font-semibold">
                  <CalendarDays size={16} />
                  Feb 2023 – Jan 2027
                </span>

                <p className="text-gray-500 text-sm mt-3">
                  Final Year · Expected Completion Jan 2027
                </p>
              </div>
            </div>

            {/* Academic Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2
              gap-4 mb-10">

              <div className="bg-blue-50/70 rounded-2xl p-6
                border border-blue-100">
                <div className="flex items-center gap-2
                  text-navy-light mb-3">
                  <Award size={21} />
                  <span className="text-sm font-semibold">
                    Academic Standing
                  </span>
                </div>

                <h4 className="text-3xl font-bold text-navy">
                  Top 5
                </h4>

                <p className="text-gray-600 text-sm mt-2">
                  Among 40 students in the class
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6
                border border-gray-100">
                <div className="flex items-center gap-2
                  text-navy-light mb-3">
                  <GraduationCap size={21} />
                  <span className="text-sm font-semibold">
                    Academic Performance
                  </span>
                </div>

                <h4 className="text-3xl font-bold text-navy">
                  3.27
                  <span className="text-base text-gray-500">
                    {' '}/ 4.00
                  </span>
                </h4>

                <p className="text-gray-600 text-sm mt-2">
                  Current cumulative GPA
                </p>
              </div>

            </div>

            {/* Coursework */}
            <div className="mb-9">
              <div className="flex items-center gap-3 mb-5">
                <BookOpen className="text-navy-light" size={21} />
                <h4 className="text-lg font-bold text-navy">
                  Relevant Coursework
                </h4>
              </div>

              <div className="flex flex-wrap gap-2">
                {coursework.map((item) => (
                  <span key={item}
                    className="px-4 py-2 rounded-lg
                    bg-gray-50 border border-gray-200
                    text-gray-700 text-sm font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Research Direction */}
            <div className="pt-8 border-t border-gray-100">
              <h4 className="text-lg font-bold text-navy mb-5">
                Research & Academic Interests
              </h4>

              <div className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <span key={item}
                    className="px-4 py-2 rounded-lg
                    bg-blue-50 text-navy-light
                    text-sm font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
