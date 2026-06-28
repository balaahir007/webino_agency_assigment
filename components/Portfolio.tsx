"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import Image from "next/image";

const projects = [
  {
    title: "Aurora Dashboard",
    category: "Web Platform",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    color: "from-blue-500/20 to-violet-500/20",
  },
  {
    title: "Nebula Brand Identity",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Prism Mobile App",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    title: "Velocity E-Commerce",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Lumina Campaign",
    category: "Digital Marketing",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Zenith SaaS Platform",
    category: "Product Design",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80",
    color: "from-violet-500/20 to-purple-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 lg:py-32 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--secondary)] text-[var(--primary)] text-sm font-semibold mb-6 border border-[var(--border)]">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--foreground)]">
            Selected{" "}
            <span className="gradient-text">projects</span>
          </h2>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            A curated selection of our recent work spanning brand, web, and digital experiences.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative rounded-3xl overflow-hidden bg-[var(--background)] border border-[var(--border)] hover:shadow-2xl hover:shadow-[var(--primary)]/10 transition-shadow duration-500 cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-4 right-4 flex items-center justify-between"
                >
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                    View Project
                    <FaExternalLinkAlt className="w-3 h-3" />
                  </span>
                </motion.div>
              </div>

              <div className="relative p-6">
                <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="mt-2 text-xl font-bold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="mt-4 w-0 group-hover:w-full h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-3 px-8 py-4 text-base font-semibold rounded-full bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--muted)] transition-all duration-300 border border-[var(--border)]"
          >
            View All Projects
            <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
