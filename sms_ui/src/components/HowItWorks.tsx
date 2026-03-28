"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const steps = [
  "Download the Smart SMS application (.exe file) from the website and read the instructions provided.",
  <span key="step-2">
    Install the Simple SMS Gateway mobile app:{" "}
    <a 
      href="https://play.google.com/store/apps/details?id=com.pabrikaplikasi.simplesmsgateway" 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-primary-400 hover:text-primary-300 underline underline-offset-4 break-all"
    >
      Play Store Link
    </a>
  </span>,
  "Connect both your mobile device and laptop to the same Wi-Fi network (the server works only on Wi-Fi, not mobile data).",
  "Install the downloaded .exe file. Register using your email ID and password, then log in. (Do not forget your password.)",
  "Prepare your Excel file according to the template provided in the application.",
  "Upload the Excel file and click 'Process File'.",
  "After processing, the SMS Dashboard will open.",
  "Start the server in the mobile SMS Gateway app. You will receive a server URL (e.g., http://192.168.1.100:8080/send-sms). Enter this URL in the SMS Dashboard on your laptop. If you cannot edit the URL, minimize and reopen the application.",
  "Click 'Start Sending Messages'. Messages will be sent automatically. Download the report for your reference."
];

export default function HowItWorks() {
  return (
    <section className="py-24 relative overflow-hidden bg-white/5 border-y border-white/10">
      <div className="absolute inset-0 bg-[#030014]/50 backdrop-blur-3xl -z-10" />
      
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Step-by-Step Instructions</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Follow these instructions carefully to set up and send SMS automatically.</p>
        </div>

        <div className="space-y-6 relative">
          {/* Vertical line connecting steps */}
          <div className="absolute left-[23px] top-4 bottom-8 w-0.5 bg-gradient-to-b from-primary-500/50 via-secondary-500/20 to-transparent hidden md:block" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative flex items-start gap-6 glass p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-colors"
            >
              <div className="shrink-0 w-12 h-12 rounded-full bg-primary-900/50 border border-primary-500/50 flex items-center justify-center text-primary-400 font-bold text-lg relative z-10 glow">
                {index + 1}
              </div>
              <div className="pt-2">
                <p className="text-gray-300 leading-relaxed text-lg">{step}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
