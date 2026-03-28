"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 glass border-b border-b-white/5 border-t-0 border-x-0"
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-500">
          Smart SMS System
        </div>
        
        <Link 
          href="https://github.com/logicallords-alt/smart-sms-app/releases/download/v.0.0.2/Smart.SMS.System.Setup.1.0.0.1.exe"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-medium transition-all glow text-sm"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Download for Windows</span>
          <span className="sm:hidden">Download</span>
        </Link>
      </div>
    </motion.nav>
  );
}
