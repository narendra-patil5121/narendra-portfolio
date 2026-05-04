import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaHeart } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative pt-28 pb-8 px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-3 block">Let's Connect</span>
          <h2 className="section-heading gradient-text inline-block mb-6">Get In Touch</h2>
          <p className="text-gray-400 max-w-md mx-auto text-lg leading-relaxed mb-10">
            I'm always open to new opportunities and collaborations. Feel free to reach out if you'd like to work together!
          </p>
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="mailto:narendra@email.com" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow mb-12">
            <HiOutlineMail size={20} />
            Say Hello
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5 mb-12">
          {[
            { icon: <FaGithub size={20} />, href: "https://github.com/", label: "GitHub" },
            { icon: <FaLinkedinIn size={20} />, href: "https://linkedin.com/", label: "LinkedIn" },
            { icon: <HiOutlineMail size={20} />, href: "mailto:narendra@email.com", label: "Email" },
          ].map((s) => (
            <motion.a key={s.label} whileHover={{ scale: 1.15, y: -2 }} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white transition-all">
              {s.icon}
            </motion.a>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Copyright */}
        <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
          © {currentYear} Narendra Patil. Made with <FaHeart className="text-pink-500" size={12} /> using React
        </p>
      </div>
    </footer>
  );
}
