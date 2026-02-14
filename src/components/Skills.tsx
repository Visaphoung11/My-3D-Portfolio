import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Helper to fetch high-quality colored icons
  const getIcon = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

  const frontendSkills = [
    { name: "React", icon: getIcon("react"), level: 90 },
    { name: "JavaScript", icon: getIcon("javascript"), level: 95 },
    { name: "TypeScript", icon: getIcon("typescript"), level: 85 },
    { name: "Tailwind CSS", icon: getIcon("tailwindcss"), level: 90 },
    { name: "Flutter", icon: getIcon("flutter"), level: 85 },
    { name: "Dart", icon: getIcon("dart"), level: 80 },
  ];

  const backendSkills = [
    { name: "Node.js", icon: getIcon("nodedotjs"), level: 85 },
    { name: "Java", icon: "https://www.vectorlogo.zone/logos/java/java-icon.svg", level: 85 }, // Forced Coffee Cup Logo
    { name: "Spring Boot", icon: getIcon("springboot"), level: 75 },
    { name: "Express", icon: getIcon("express"), level: 85 },
    { name: "MongoDB", icon: getIcon("mongodb"), level: 80 },
    { name: "Next.js", icon: getIcon("nextdotjs"), level: 80 },
  ];

  const tools = [
    { name: "VS Code", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg", level: 95 }, // Direct VS Code SVG
    { name: "Postman", icon: getIcon("postman"), level: 90 },
    { name: "MySQL", icon: getIcon("mysql"), level: 80 },
    { name: "Git", icon: getIcon("git"), level: 85 },
    { name: "GitHub", icon: getIcon("github"), level: 90 },
    { name: "Docker", icon: getIcon("docker"), level: 70 },
  ];

  const SkillCard = ({ skills, title, delay }: { skills: any[]; title: string; delay: number }) => (
    <motion.div
      className="glass rounded-3xl p-8 bg-white/5 backdrop-blur-lg border border-white/10"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.8 }}
    >
      <h3 className="text-2xl font-bold mb-6 dark:text-white text-gray-800 text-center">
        {title}
      </h3>
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={skill.name} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-6 h-6 object-contain"
                />
                <span className="font-medium dark:text-white text-gray-800">
                  {skill.name}
                </span>
              </div>
              <span className="text-sm dark:text-gray-400 text-gray-600">
                {skill.level}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : {}}
                transition={{ delay: delay + 0.2 + index * 0.1, duration: 1 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-3 gap-8">
          <SkillCard skills={frontendSkills} title="Frontend & Mobile" delay={0.2} />
          <SkillCard skills={backendSkills} title="Backend" delay={0.4} />
          <SkillCard skills={tools} title="Tools & Database" delay={0.6} />
        </div>
      </div>
    </section>
  );
};

export default Skills;