"use client";

import { motion } from "framer-motion";
import { HardDriveDownload } from "lucide-react";

export default function DownloadSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background neon effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary-500/20 rounded-full blur-[150px] -z-10 mix-blend-screen" />
      
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto glass p-12 md:p-16 rounded-[3rem] border border-white/10 relative"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
            Ready to Automate?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto">
            Download the Smart SMS Application now and stop typing the same messages over and over again.
          </p>
          
          <motion.a
            href="https://github.com/logicallords-alt/smart-sms-app/releases/download/v.0.0.2/Smart.SMS.System.Setup.1.0.0.1.exe"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex flex-col items-center justify-center px-12 py-5 bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-500 hover:to-secondary-400 text-white rounded-full transition-all glow overflow-hidden min-w-[300px]"
          >
            <div className="flex items-center gap-3 font-bold text-xl relative z-10">
              <HardDriveDownload className="w-6 h-6" />
              Download for Windows
            </div>
            <div className="text-white/70 text-sm mt-1 font-medium relative z-10">
              Version 1.0.1 • ~85 MB
            </div>
            
            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-[100%] group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
          </motion.a>
          
          <p className="mt-6 text-sm text-gray-500">
            Requires Windows 10 or higher.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
