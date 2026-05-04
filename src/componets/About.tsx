import { motion } from "framer-motion";
import { HiCode, HiAcademicCap, HiLightningBolt } from "react-icons/hi";

const stats = [
  { icon: <HiCode size={24} />, value: "10+", label: "Projects Built" },
  { icon: <HiAcademicCap size={24} />, value: "B.E.", label: "Computer Engg." },
  { icon: <HiLightningBolt size={24} />, value: "2+", label: "Years Coding" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="absolute top-0 left-1/3 w-72 h-72 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-3 block">Get to Know Me</span>
          <h2 className="section-heading gradient-text inline-block">About Me</h2>
        </motion.div>
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="md:col-span-3">
            <div className="glass-card rounded-2xl p-8 glow-purple">
              <p className="text-gray-400 leading-relaxed text-lg mb-6">
                I'm <span className="text-white font-semibold">Narendra Patil</span>, a Computer Engineering student with a deep passion for web development. I love crafting clean, modern user interfaces and bringing ideas to life through code.
              </p>
              <p className="text-gray-400 leading-relaxed text-lg mb-6">
                I specialize in <span className="text-indigo-400">React</span>, <span className="text-purple-400">Tailwind CSS</span>, and modern JavaScript, constantly exploring new technologies and best practices.
              </p>
              <p className="text-gray-400 leading-relaxed text-lg">
                When I'm not coding, you'll find me exploring new tech trends, contributing to open source, or learning about system design and backend development.
              </p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="md:col-span-2 flex flex-col gap-5">
            {stats.map((stat) => (
              <motion.div key={stat.label} whileHover={{ scale: 1.03, x: -5 }} className="glass-card rounded-xl p-6 flex items-center gap-5 group cursor-default">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 group-hover:text-white group-hover:from-indigo-500 group-hover:to-purple-500 transition-all duration-300">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-white font-['Outfit']">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
