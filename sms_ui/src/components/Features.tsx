"use client";

import { motion } from "framer-motion";
import { 
  FileSpreadsheet, 
  MessageSquare, 
  Smartphone, 
  Clock, 
  LayoutDashboard, 
  FileText 
} from "lucide-react";

const features = [
  {
    icon: <FileSpreadsheet className="w-8 h-8 text-primary-400" />,
    title: "Excel Upload & Auto Parsing",
    details: ["Upload student data easily", "Automatically detects headers (Name, Reg No, Marks)"]
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-secondary-400" />,
    title: "Custom Message Generation",
    details: ["Personalized SMS for every student", "Includes dynamic remarks and exam details"]
  },
  {
    icon: <Smartphone className="w-8 h-8 text-primary-400" />,
    title: "SMS Gateway Integration",
    details: ["Works with mobile SMS gateway apps", "Supports dynamic URL configurations"]
  },
  {
    icon: <Clock className="w-8 h-8 text-secondary-400" />,
    title: "Automated Sending with Delay",
    details: ["Prevents network overload", "Ensures reliable delivery"]
  },
  {
    icon: <LayoutDashboard className="w-8 h-8 text-primary-400" />,
    title: "Real-Time Dashboard",
    details: ["Track Sent, Pending, and Failed", "Live progress bar updates"]
  },
  {
    icon: <FileText className="w-8 h-8 text-secondary-400" />,
    title: "Report Generation",
    details: ["Download CSV reports of SMS results", "Keep records of all batches"]
  }
];

export default function Features() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to automate communication effectively.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-2xl border-t border-t-white/10 hover:border-primary-500/50 transition-colors group relative overflow-hidden"
            >
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="mb-6 p-4 glass inline-block rounded-xl border border-white/5 group-hover:glow">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
              <ul className="space-y-2">
                {feature.details.map((detail, i) => (
                  <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                    <span className="text-primary-500 mt-1">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
