import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skills = [
    'React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'TypeScript', 'Java', 'Spring Boot', 'Dart', 'Flutter'
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="glass rounded-3xl p-8 lg:p-12"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-bold mb-6 dark:text-white text-gray-800 flex items-center">
              Hi there! I'm Visal 👋
            </h3>

            <div className="space-y-4 dark:text-gray-300 text-gray-600 text-lg leading-relaxed">
              <p>
                I'm a passionate full-stack developer and finance student with
                real-world experience solving business problems. Currently bridging the gap between Finance and Banking logic and modern web architecture, I leverage a stack including TypeScript, Spring Boot, and Flutter to build secure, real-time applications that solve complex business challenges.
              </p>

              <p>
                I specialize in Spring boot, Node.js, and MongoDB, with experience in
                building complete CRUD applications for real companies.
                Currently studying Finance and Banking while developing
                practical web applications that solve actual business
                challenges.
              </p>

              <p>
                My background includes teaching and interpreting, which has
                strengthened my communication skills and ability to bridge
                technical concepts with business needs.
              </p>
            </div>

            {/* Skills Tags */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4 dark:text-white text-gray-800">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 rounded-full text-sm font-medium dark:text-white text-gray-800 border border-white/20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="relative glass rounded-3xl p-8 text-center">
              <motion.div
                className="relative mx-auto mb-6 w-64 h-64"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-full animate-pulse-glow opacity-75"></div>
                <img
                  src="/images/photo_2025-09-17_12-25-42.jpg"
                  alt="Visal Phoung"
                  className="relative w-full h-full rounded-full object-cover border-4 border-white/20"
                />
              </motion.div>

              <h4 className="text-xl font-bold dark:text-white text-gray-800 mb-2">
                Passionate developer with a love for creating beautiful,
                functional, and user-friendly digital experiences.
              </h4>
            </div>

            {/* Floating elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full opacity-20 blur-xl"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-neon-pink to-neon-purple rounded-full opacity-20 blur-xl"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;