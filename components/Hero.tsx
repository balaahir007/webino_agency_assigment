"use client";

import { motion } from "framer-motion";
import { FaArrowRight, FaPlay, FaRocket, FaCode, FaPaintBrush } from "react-icons/fa";
import Image from "next/image";

const floatingElements = [
  { icon: FaRocket, color: "text-blue-500", x: "10%", y: "20%", delay: 0, size: "w-8 h-8" },
  { icon: FaCode, color: "text-violet-500", x: "80%", y: "15%", delay: 1, size: "w-10 h-10" },
  { icon: FaPaintBrush, color: "text-pink-500", x: "75%", y: "70%", delay: 2, size: "w-9 h-9" },
  { icon: FaRocket, color: "text-amber-500", x: "15%", y: "75%", delay: 1.5, size: "w-7 h-7" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-0"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-violet-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px]" />
      </div>

      {floatingElements.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -15, 0],
          }}
          transition={{
            opacity: { delay: 0.5 + index * 0.2, duration: 0.5 },
            scale: { delay: 0.5 + index * 0.2, duration: 0.5 },
            y: { repeat: Infinity, duration: 3 + index * 0.5, ease: "easeInOut" },
          }}
          className={`absolute ${item.x} ${item.y} ${item.color} ${item.size} glass rounded-2xl flex items-center justify-center shadow-xl`}
        >
          <item.icon className="w-5 h-5" />
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--secondary)] text-[var(--foreground)] text-sm font-medium border border-[var(--border)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Available for new projects
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-[var(--foreground)]"
          >
            We build{" "}
            <span className="gradient-text">digital</span>
            <br />
            experiences that{" "}
            <span className="gradient-text">matter</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-8 text-lg sm:text-xl text-[var(--muted-foreground)] max-w-2xl leading-relaxed"
          >
            Premium design agency crafting world-class websites, brands, and digital products for companies ready to scale and impact.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-3 px-8 py-4 text-base font-semibold rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]/90 transition-all duration-300 shadow-xl shadow-[var(--primary)]/25 hover:shadow-2xl hover:shadow-[var(--primary)]/40"
            >
              View Our Work
              <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-3 px-8 py-4 text-base font-semibold rounded-full bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--muted)] transition-all duration-300 border border-[var(--border)]"
            >
              <FaPlay className="w-3 h-3" />
              Our Services
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-16 flex items-center justify-center"
          >
            <div className="relative w-full max-w-3xl">
              <div className="glass rounded-3xl p-2 shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600/10 via-violet-600/10 to-pink-600/10 aspect-video">
                  <Image
                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80"
                    alt="Agency workspace"
                    fill
                    className="object-cover rounded-2xl opacity-90"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 to-transparent rounded-2xl" />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-2xl"
                  >
                    <FaPlay className="w-5 h-5 ml-1" />
                  </motion.button>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-violet-600 rounded-3xl -z-10 opacity-60 blur-sm" />
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-pink-500 to-amber-400 rounded-3xl -z-10 opacity-40 blur-md" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
