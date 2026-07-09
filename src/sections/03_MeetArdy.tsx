'use client';

import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function MeetArdy() {
  return (
    <section className="relative w-full py-24 md:py-32 bg-gradient-to-b from-white to-gray-100 flex items-center justify-center overflow-hidden">
      {/* Background ambient glows (optional) */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-24">
          
        {/* Left Side: Ardy Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-1/2 flex justify-center items-center"
        >
          <div className="relative w-full max-w-[500px] aspect-square">
            <img 
              src="/assets/00_shared/ardy-happy.png" 
              alt="Ardy the AI Companion" 
              className="w-full h-full object-contain drop-shadow-xl"
            />
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left gap-6">
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 text-purple-600 font-medium text-sm mb-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Meet Ardy</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tighter text-gray-900 leading-[1.05]"
          >
            Not another reminder.<br />
            <span className="text-[#8B5CF6]">Someone who stays.</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="text-gray-500 font-medium text-lg md:text-xl max-w-[500px] leading-snug tracking-normal mt-2"
          >
            Ardy isn't here to organize your list. Ardy is here for the one thing every app you've tried has failed at: staying with a task after the first reminder gets ignored.
          </motion.p>
          
        </div>

      </div>
    </section>
  );
}
