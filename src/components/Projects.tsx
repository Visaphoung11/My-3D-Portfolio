import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github } from "lucide-react";

const Projects: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const dynamicProjects = [
    {
      title: "Nagabalm Management System",
      description:
        "Full-stack CRUD management dashboard for a real company, solving actual business problems with employee and product management.",
      image: "/images/nagabalm-project.png",
      tech: [
        "Next.js",
        "Prisma ORM",
        "PostgreSQL",
        "TypeScript",
        "Tailwind CSS",
      ],
      liveUrl: "https://www.thenagabalm.com/en",
      githubUrl: "#",
      featured: true,
      type: "Full-Stack Application",
    },
    {
      title: "Library Management System",
      description:
        "Complete library management system with Vue.js frontend, featuring full CRUD operations for students, books, and borrowing records.",
      image: "/images/library-management.png",
      tech: ["Vue.js", "Node.js", "Express", "MongoDB", "JavaScript"],
      liveUrl: "https://library-deployment-frontend.vercel.app",
      githubUrl: "#",
      featured: true,
      type: "Full-Stack Application",
    },
    {
      title: "Weather Application",
      description:
        "Real-time weather application with location-based forecasts and interactive UI.",
      image: "/images/weather-app.png",
      tech: ["React", "Weather API", "CSS3", "JavaScript"],
      liveUrl: "https://weather-app-six-pi-46.vercel.app",
      githubUrl: "#",
      featured: false,
      type: "Frontend Application",
    },
  ];

  const staticProjects = [
    {
      title: "Interior Design Website",
      description:
        "Modern interior design showcase website with elegant animations and responsive design.",
      image: "/images/interior-design.png",
      tech: ["HTML5", "CSS3", "JavaScript", "GSAP"],
      liveUrl: "https://interior-design-lac.vercel.app",
      githubUrl: "#",
      featured: false,
      type: "Static Website",
    },
    {
      title: "Small World Company",
      description:
        "Corporate website for Small World Company with modern design and smooth animations.",
      image: "/images/small-world-company.png",
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      liveUrl:
        "https://visaphoung11.github.io/Small-World-Company-Visal-Neath-Rachana-/",
      githubUrl: "#",
      featured: false,
      type: "Static Website",
    },
    {
      title: "Furniture Company",
      description:
        "E-commerce style furniture showcase with product galleries and modern UI.",
      image: "/images/furniture-company.png",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      liveUrl: "https://team1-furniture-company.vercel.app/index.html",
      githubUrl: "#",
      featured: false,
      type: "Static Website",
    },
    {
      title: "Beauty Salon Website",
      description:
        "Elegant beauty salon website with service showcases and booking interface.",
      image: "/images/Screenshot 2025-09-17 130137.png",
      tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
      liveUrl: "https://beauty-salon-website-omega.vercel.app",
      githubUrl: "#",
      featured: false,
      type: "Static Website",
    },
  ];

  const allProjects = [...dynamicProjects, ...staticProjects];

  const ProjectCard = ({ project, index }: { project: any; index: number }) => (
    <motion.div
      className={`glass rounded-3xl overflow-hidden group ${project.featured ? "lg:col-span-2" : ""
        }`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      whileHover={{ scale: 1.02, rotateY: 2 }}
    >
      {/* Project Image */}
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Project Type Badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${project.type === "Full-Stack Application"
              ? "bg-gradient-to-r from-green-400 to-blue-500 text-white"
              : project.type === "Frontend Application"
                ? "bg-gradient-to-r from-blue-400 to-purple-500 text-white"
                : "bg-gradient-to-r from-purple-400 to-pink-500 text-white"
              }`}
          >
            {project.type}
          </span>
        </div>

        {/* Links */}
        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ExternalLink size={16} className="text-white" />
          </motion.a>
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Github size={16} className="text-white" />
          </motion.a>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 lg:p-8">
        <h3 className="text-xl lg:text-2xl font-bold mb-3 dark:text-white text-gray-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-neon-blue group-hover:to-neon-purple group-hover:bg-clip-text transition-all duration-300">
          {project.title}
        </h3>

        <p className="dark:text-gray-300 text-gray-600 mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech: string, techIndex: number) => (
            <motion.span
              key={tech}
              className="px-3 py-1 bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 rounded-full text-sm font-medium dark:text-white text-gray-800 border border-white/20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 + techIndex * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-medium text-center hover:from-neon-purple hover:to-neon-pink transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Live
          </motion.a>
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 glass rounded-lg dark:text-white text-gray-800 font-medium hover:bg-white/20 transition-all duration-300 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={18} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
          <p className="mt-6 text-lg dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
            Real-world applications and websites I've built, from dynamic
            full-stack solutions to elegant static sites
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {allProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* Floating Background Elements */}
        <div className="relative mt-16 h-32 overflow-hidden">
          {[...Array(6)].map((_, index) => (
            <motion.div
              key={index}
              className="absolute w-4 h-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full opacity-20"
              style={{
                left: `${10 + index * 15}%`,
                top: `${Math.random() * 80}%`,
              }}
              animate={{
                y: [0, -40, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4 + index,
                repeat: Infinity,
                delay: index * 0.5,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;