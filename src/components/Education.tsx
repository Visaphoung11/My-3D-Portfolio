import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { BookOpen } from "lucide-react";

const Education: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const education = [
    {
      degree: "Bachelor of Finance and Banking",
      school: "National University of Management (NUM)",
      location: "Phnom Penh, Cambodia",
      period: "2021 - Present (Year 4)",
      description:
        "Currently in my fourth year, studying finance and banking to bridge technology and business understanding.",
      status: "In Progress",
      icon: "/images/photo_2025-09-17_22-03-39.jpg",
      color: "from-blue-400 to-purple-500",
      current: true,
    },
    {
      degree: "Full Stack Web & App Development",
      school: "Pour un Sourire d'Enfant (PSE)",
      location: "Phnom Penh, Cambodia",
      period: "2024 - Present",
      description:
        "Intensive full-stack development program focusing on modern web technologies and real-world applications.",
      status: "In Progress",
      icon: "/images/photo_2025-09-17_22-03-39 (2).jpg",
      color: "from-green-400 to-blue-500",
      current: true,
    },
    {
      degree: "ACE GEP 12 (General English Program)",
      school: "Australian Centre for Education (ACE)",
      location: "Cambodia",
      period: "2020 - 2021",
      description:
        "Completed comprehensive English language program, developing strong communication skills.",
      status: "Completed",
      icon: "/images/photo_2025-09-17_16-23-58.jpg",
      color: "from-purple-400 to-pink-500",
      current: false,
    },
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
          <p className="mt-6 text-lg dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
            Combining technical skills with business knowledge through
            continuous learning
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="glass rounded-3xl p-6 lg:p-8 relative overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.02, rotateY: 5 }}
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>

              {/* Status badge */}
              <div className="flex items-center justify-between mb-6">
                <motion.div
                  className={`p-3 rounded-2xl bg-gradient-to-r ${edu.color} bg-opacity-20`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {typeof edu.icon === "string" && !edu.icon.startsWith("/") ? (
                    <span className="text-4xl">{edu.icon}</span>
                  ) : (
                    <img
                      src={edu.icon}
                      alt={`${edu.degree} icon`}
                      className="w-12 h-12 object-contain rounded-full" // Adjusted to match the approximate size of text-4xl
                    />
                  )}
                </motion.div>

                <motion.div
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    edu.current
                      ? "bg-gradient-to-r from-green-400 to-blue-500 text-white"
                      : "bg-gradient-to-r from-gray-400 to-gray-600 text-white"
                  }`}
                  animate={edu.current ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {edu.status}
                </motion.div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold dark:text-white text-gray-800 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-neon-blue group-hover:to-neon-purple group-hover:bg-clip-text transition-all duration-300">
                  {edu.degree}
                </h3>

                <p
                  className={`font-semibold mb-2 bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}
                >
                  {edu.school}
                </p>

                <div className="flex items-center text-sm dark:text-gray-400 text-gray-600 mb-4">
                  <BookOpen size={14} className="mr-2" />
                  {edu.period}
                </div>

                <p className="dark:text-gray-300 text-gray-600 leading-relaxed">
                  {edu.description}
                </p>
              </div>

              {/* Decorative elements */}
              <motion.div
                className={`absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-r ${edu.color} rounded-full opacity-10 blur-xl`}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          className="mt-16 grid md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="glass rounded-2xl p-6 text-center">
            <motion.div
              className="text-3xl mb-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎯
            </motion.div>
            <h3 className="text-lg font-semibold dark:text-white text-gray-800 mb-2">
              Current Focus
            </h3>
            <p className="dark:text-gray-300 text-gray-600 text-sm">
              Balancing finance studies with intensive web development training
              to create innovative fintech solutions
            </p>
          </div>

          <div className="glass rounded-2xl p-6 text-center">
            <motion.div
              className="text-3xl mb-4"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🚀
            </motion.div>
            <h3 className="text-lg font-semibold dark:text-white text-gray-800 mb-2">
              Future Goals
            </h3>
            <p className="dark:text-gray-300 text-gray-600 text-sm">
              Combining technical expertise with financial knowledge to build
              impactful digital solutions
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
