"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-28 pb-12 md:pt-32 relative overflow-hidden">
      {/* 배경 장식 요소 */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/10 dark:bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/10 dark:bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl w-full text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-zinc-500 dark:text-zinc-400 font-semibold tracking-[0.2em] uppercase text-xs mb-6">
            Software Engineer Portfolio
          </h2>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[1.1]">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 via-primary to-zinc-900 dark:from-white dark:via-primary dark:to-white bg-[length:200%_auto] animate-gradient">{portfolioData.name}</span>
          </h1>
          <p className="text-2xl md:text-3xl font-medium text-zinc-400 dark:text-zinc-500 mt-4 tracking-tight">
            Building efficient code & scalable systems.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base md:text-lg text-zinc-600 dark:text-zinc-300 max-w-3xl mx-auto leading-relaxed whitespace-pre-line break-keep"
        >
          {portfolioData.about}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
        >
          {portfolioData.highlights.map((item) => (
            <div key={item.label} className="glass-card rounded-2xl px-4 py-5">
              <div className="text-xl md:text-2xl font-bold tracking-tight text-primary tabular-nums">
                {item.value}
              </div>
              <div className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-1 break-keep">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-4 flex flex-col sm:flex-row justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-4 bg-primary text-white rounded-full font-bold shadow-xl shadow-primary/20 hover:bg-primary-hover hover:scale-105 transition-all active:scale-95 text-center"
          >
            View Projects
          </a>
          <a
            href="/LeeHoYoon_Portfolio.pdf"
            download="LeeHoYoon_Portfolio.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 glass-card rounded-full font-bold flex items-center justify-center gap-2 hover:bg-primary/5 dark:hover:bg-primary/5 hover:border-primary/30 transition-all hover:scale-105 active:scale-95 text-primary text-center"
          >
            <FileText className="w-5 h-5" />
            PDF Download
          </a>
          <a
            href="#contact"
            className="px-8 py-4 glass-card rounded-full font-bold hover:bg-primary/5 dark:hover:bg-primary/5 hover:border-primary/30 transition-all hover:scale-105 active:scale-95 text-center"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="mt-12 hidden md:block"
      >
        <div className="flex flex-col items-center gap-2 text-zinc-400">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 6s ease infinite;
        }
      `}</style>
    </section>
  );
}
