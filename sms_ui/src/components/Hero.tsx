"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background glowing blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-500/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-secondary-500/10 rounded-full blur-[150px] -z-10 mix-blend-screen" />

      <div className="container mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full glass border-primary-500/30 text-sm font-medium text-primary-400"
          >
            The Solution is Here
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Stop Sending Repetitive Messages.<br className="hidden md:block" />
            <span className="text-gradient">Automate with Smart SMS.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Send personalized SMS to students in seconds. The intelligent web application designed for educators and class advisors.
          </p>
          
        </motion.div>
      </div>
    </section>
  );
}
