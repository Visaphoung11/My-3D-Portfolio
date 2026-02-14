import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, Award } from 'lucide-react';

const Experience: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      title: 'Full-Stack Web & App Development Student',
      company: 'Pour un Sourire d\'Enfant (PSE)',
      location: 'Phnom Penh, Cambodia',
      period: '2024 - Present',
      description: 'Interviewed and accepted into the WMAD (Web and App Development) program. Currently developing real-world projects and building comprehensive full-stack applications.',
      highlights: [
        'Passed competitive interview process',
        'Building full-stack applications with modern technologies',
        'Working on real company projects',
        'Developing CRUD management systems'
      ],
      icon: '💻',
      current: true
    },
    {
      title: 'Teacher & Interpreter',
      company: 'Church Ministry',
      location: 'Siem Reap & Phnom Penh, Cambodia',
      period: '2021 - 2023',
      description: 'Served as a teacher and interpreter, developing strong communication skills and the ability to bridge language and cultural barriers.',
      highlights: [
        'Taught and mentored community members',
        'Provided interpretation services',
        'Developed excellent communication skills',
        'Built cross-cultural understanding'
      ],
      icon: '🎓',
      current: false
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
            Experience & Timeline
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-pink mx-auto rounded-full"></div>
          <p className="mt-6 text-lg dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
            My journey combining real-world problem-solving with continuous learning
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-blue via-neon-purple to-neon-pink"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="relative flex items-start mb-12 last:mb-0"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              {/* Timeline dot */}
              <motion.div
                className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full ${
                  exp.current 
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple animate-pulse-glow' 
                    : 'bg-gradient-to-r from-neon-purple to-neon-pink'
                } text-2xl`}
                whileHover={{ scale: 1.1 }}
              >
                {exp.icon}
              </motion.div>

              {/* Content */}
              <motion.div
                className="ml-8 flex-1 glass rounded-3xl p-6 lg:p-8"
                whileHover={{ scale: 1.02, rotateY: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h3 className="text-xl lg:text-2xl font-bold dark:text-white text-gray-800 mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-lg font-semibold bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
                      {exp.company}
                    </p>
                  </div>
                  
                  {exp.current && (
                    <motion.div
                      className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white text-sm font-medium mt-2 lg:mt-0"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Award size={14} className="mr-1" />
                      Current
                    </motion.div>
                  )}
                </div>

                {/* Meta info */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4 text-sm dark:text-gray-400 text-gray-600">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2" />
                    {exp.period}
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-2" />
                    {exp.location}
                  </div>
                </div>

                {/* Description */}
                <p className="dark:text-gray-300 text-gray-600 mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2">
                  {exp.highlights.map((highlight, highlightIndex) => (
                    <motion.div
                      key={highlightIndex}
                      className="flex items-center text-sm dark:text-gray-300 text-gray-600"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: index * 0.2 + highlightIndex * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full mr-3 flex-shrink-0"></div>
                      {highlight}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Note about experience */}
        <motion.div
          className="mt-12 text-center glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h3 className="text-lg font-semibold dark:text-white text-gray-800 mb-2">
            🚀 Focus on Real-World Impact
          </h3>
          <p className="dark:text-gray-300 text-gray-600">
            While I'm currently a student, I emphasize real-world problem-solving and practical project experience. 
            My projects solve actual business challenges and demonstrate hands-on technical skills.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;