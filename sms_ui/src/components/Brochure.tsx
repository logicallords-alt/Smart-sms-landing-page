"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download } from "lucide-react";

export default function Brochure() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Product Brochure</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Explore the full capabilities of our Smart SMS System.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto glass p-2 rounded-3xl"
        >
          <div className="group relative overflow-hidden rounded-2xl bg-black border border-white/10 flex justify-center items-center">
            {/* Switched to standard img for automatic tall aspect ratio scaling */}
            <img 
               src="/sms_broucher.jpeg" 
               alt="Smart SMS System Brochure"
               className="w-full max-w-3xl h-auto object-contain scale-100 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            />
               
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <a 
                href="/sms_broucher.jpeg" 
                download="Smart-SMS-Brochure.jpeg"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-medium transition-colors glow"
              >
                <Download className="w-5 h-5" />
                Download Brochure
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
