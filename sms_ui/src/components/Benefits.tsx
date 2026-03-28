"use client";

import { motion } from "framer-motion";
import { Zap, CheckCircle, Smile, Users } from "lucide-react";

const benefits = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Saves Time",
    desc: "Send thousands of messages in minutes."
  },
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: "Reduces Human Error",
    desc: "Automated parsing prevents mistaken inputs."
  },
  {
    icon: <Smile className="w-6 h-6" />,
    title: "Easy to Use",
    desc: "Simple, intuitive interface designed for educators."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Scalable for Large Classes",
    desc: "Handles massive Excel sheets with ease."
  }
];

export default function Benefits() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">The benefits of adopting the Smart SMS System.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="glass p-6 rounded-2xl flex flex-col items-center text-center group"
            >
              <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center mb-4 text-primary-400 group-hover:text-primary-300 transition-colors group-hover:glow">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 text-white">{benefit.title}</h3>
              <p className="text-sm text-gray-400">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
