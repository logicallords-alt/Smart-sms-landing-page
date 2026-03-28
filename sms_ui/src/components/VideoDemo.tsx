"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

export default function VideoDemo() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-24 relative overflow-hidden bg-black/50 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Watch How It Works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">See the Smart SMS System in action.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden glass aspect-video flex items-center justify-center"
        >
          {!isPlaying ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary-900/40 to-secondary-900/40 cursor-pointer group" onClick={() => setIsPlaying(true)}>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              <div className="w-20 h-20 rounded-full bg-primary-500 flex items-center justify-center z-10 glow transition-transform group-hover:scale-110">
                <Play className="w-8 h-8 text-white ml-2" />
              </div>
              <span className="mt-6 text-white font-medium tracking-wide z-10">PLAY DEMO</span>
            </div>
          ) : (
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/E1q1PXOJOzs?autoplay=1"
              title="Smart SMS System Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          )}
        </motion.div>
      </div>
    </section>
  );
}
