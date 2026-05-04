import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiTypescript } from "react-icons/si";

const skills = [
  { name: "HTML5", icon: <FaHtml5 size={28} />, color: "from-orange-500 to-red-500" },
  { name: "CSS3", icon: <FaCss3Alt size={28} />, color: "from-blue-400 to-blue-600" },
  { name: "JavaScript", icon: <FaJs size={28} />, color: "from-yellow-400 to-yellow-600" },
  { name: "TypeScript", icon: <SiTypescript size={28} />, color: "from-blue-500 to-blue-700" },
  { name: "React", icon: <FaReact size={28} />, color: "from-cyan-400 to-blue-500" },
  { name: "Tailwind", icon: <SiTailwindcss size={28} />, color: "from-teal-400 to-cyan-500" },
  { name: "Node.js", icon: <FaNodeJs size={28} />, color: "from-green-500 to-emerald-600" },
  { name: "Git", icon: <FaGitAlt size={28} />, color: "from-orange-600 to-red-600" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-purple-400 mb-3 block">What I Work With</span>
          <h2 className="section-heading gradient-text inline-block">Technologies & Skills</h2>
        </motion.div>
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {skills.map((skill) => (
            <motion.div key={skill.name} variants={itemVariants} whileHover={{ scale: 1.05, y: -8 }} className="skill-badge glass-card rounded-2xl p-6 flex flex-col items-center gap-4 cursor-default group">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} bg-opacity-10 flex items-center justify-center text-white/80 group-hover:text-white transition-colors`} style={{ background: `linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))` }}>
                <span className="group-hover:scale-110 transition-transform">{skill.icon}</span>
              </div>
              <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
