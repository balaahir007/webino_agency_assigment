"use client";

import { motion } from "framer-motion";
import {
  FaPalette,
  FaCode,
  FaBullhorn,
  FaPenNib,
} from "react-icons/fa";

const services = [
  {
    icon: FaPalette,
    title: "UI/UX Design",
    description:
      "Intuitive interfaces and immersive user journeys crafted with precision. We blend aesthetics with usability to create experiences users love.",
    color: "from-blue-500 to-cyan-400",
    number: "01",
  },
  {
    icon: FaCode,
    title: "Web Development",
    description:
      "High-performance websites and apps built with cutting-edge technology. Scalable, secure, and blazing-fast solutions tailored to your needs.",
    color: "from-violet-500 to-purple-400",
    number: "02",
  },
  {
    icon: FaPenNib,
    title: "Branding",
    description:
      "Identity systems that tell your story with clarity and charisma. Logo design, visual language, and complete brand guidelines that stand out.",
    color: "from-amber-500 to-orange-400",
    number: "03",
  },
  {
    icon: FaBullhorn,
    title: "Digital Marketing",
    description:
      "Data-driven strategies to grow your reach, engagement, and revenue. SEO, paid media, and content that converts visitors into customers.",
    color: "from-emerald-500 to-teal-400",
    number: "04",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--secondary)] text-[var(--primary)] text-sm font-semibold mb-6 border border-[var(--border)]">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--foreground)]">
            Services designed to{" "}
            <span className="gradient-text">elevate your brand</span>
          </h2>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            We combine strategy, design, and technology to deliver end-to-end solutions that drive measurable results.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="group relative"
            >
              <div className="relative h-full p-8 lg:p-10 rounded-3xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[var(--primary)]/10 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-violet-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />

                <div className="relative">
                  <span className="absolute -top-1 -left-1 text-6xl font-bold text-[var(--border)] group-hover:text-[var(--primary)]/10 transition-colors duration-500">
                    {service.number}
                  </span>

                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white shadow-lg shadow-[var(--primary)]/30 mb-8">
                    <service.icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl lg:text-2xl font-bold text-[var(--foreground)] mb-4 group-hover:text-[var(--primary)] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[var(--muted-foreground)] leading-relaxed text-sm lg:text-base">
                    {service.description}
                  </p>

                  <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    Learn more
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
