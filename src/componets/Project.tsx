import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Blog Website",
    description: "Full-stack blog application with CRUD operations, authentication, and a rich text editor. Built with modern web technologies.",
    tags: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/",
    live: "#",
    gradient: "from-indigo-500/20 to-purple-500/20",
    shadowColor: "hover:shadow-indigo-500/20",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio showcasing projects and skills with smooth animations, responsive design, and dark mode aesthetics.",
    tags: ["React", "Tailwind", "Framer Motion"],
    github: "https://github.com/",
    live: "#",
    gradient: "from-purple-500/20 to-pink-500/20",
    shadowColor: "hover:shadow-purple-500/20",
  },
  {
    title: "Weather App",
    description: "Real-time weather application with location-based forecasts, interactive maps, and a beautiful glassmorphism interface.",
    tags: ["JavaScript", "API", "CSS"],
    github: "https://github.com/",
    live: "#",
    gradient: "from-cyan-500/20 to-blue-500/20",
    shadowColor: "hover:shadow-cyan-500/20",
  },
  {
    title: "Task Manager",
    description: "A productivity tool with drag-and-drop task management, priority labels, and local storage persistence.",
    tags: ["React", "TypeScript", "Tailwind"],
    github: "https://github.com/",
    live: "#",
    gradient: "from-emerald-500/20 to-teal-500/20",
    shadowColor: "hover:shadow-emerald-500/20",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Project() {
  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-pink-600/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-pink-400 mb-3 block">My Recent Work</span>
          <h2 className="section-heading gradient-text inline-block">Featured Projects</h2>
        </motion.div>
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div key={project.title} variants={cardVariants} whileHover={{ y: -8 }} className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 shadow-xl ${project.shadowColor} group`}>
              {/* Gradient Header Bar */}
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
              <div className="p-7">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white font-['Outfit'] group-hover:text-indigo-300 transition-colors">{project.title}</h3>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors" aria-label="GitHub">
                      <FaGithub size={18} />
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-400 transition-colors" aria-label="Live Demo">
                      <FaExternalLinkAlt size={16} />
                    </a>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-400 border border-white/5">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
