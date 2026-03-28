"use client";

import { motion } from "framer-motion";
import { Lightbulb, XCircle } from "lucide-react";

export default function About() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: What is it */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 glass rounded-xl text-primary-400">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">What is Smart SMS System?</h2>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              The <strong className="text-white">Smart SMS Sending System</strong> is an intelligent web application designed for <strong className="text-primary-400">educators</strong> and class advisors to automate sending personalized SMS messages to students or parents.
            </p>
            
            <div className="glass p-8 rounded-2xl border-l-4 border-l-primary-500">
              <h3 className="text-xl font-semibold mb-4 text-white">Why use this?</h3>
              <ul className="space-y-4">
                {[
                  "Manual messaging is slow and repetitive",
                  "High chances of human error",
                  "Time-consuming for large classes"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-400">
                    <XCircle className="w-6 h-6 text-red-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Side: Neon Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-full min-h-[400px] flex justify-center items-center"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/20 to-secondary-500/20 blur-[100px] rounded-full" />
            
            <div className="relative glass p-10 rounded-3xl border border-white/10 glow flex flex-col items-center justify-center text-center max-w-md w-full">
               <h2 className="text-5xl font-black italic tracking-tighter mb-2 text-transparent bg-clip-text bg-gradient-to-br from-primary-400 to-secondary-500 !leading-tight" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>
                 SMART<br/>SMS<br/>SYSTEM
               </h2>
               <p className="mt-6 text-sm text-gray-400 uppercase tracking-widest font-semibold">Automate Communication</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
