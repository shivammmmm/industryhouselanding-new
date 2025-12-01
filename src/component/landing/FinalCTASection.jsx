import React from 'react';
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { ArrowRight, Sparkles, Trophy, Users, Clock, CreditCard, Shield } from "lucide-react";

// Animation variants for staggered loading
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  },
};

const floatingAnimation = {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
};

export default function FinalCTASection({ onGetAccess }) {
  return (
    <section className="py-24 sm:py-32 bg-[#fafafa] relative overflow-hidden">
      
      {/* ✅ Optimized Background: Light theme with subtle warm glows and texture */}
      <div className="absolute inset-0 h-full w-full bg-[#fafafa] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-r from-amber-200/30 via-orange-100/20 to-amber-200/30 rounded-full blur-3xl pointer-events-none -mt-48" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-yellow-200/40 via-amber-200/20 to-yellow-200/40 rounded-full blur-3xl pointer-events-none -mb-32" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          {/* ✅ Floating Main Icon */}
          <motion.div 
            variants={itemVariants} 
            className="flex justify-center mb-10"
          >
            <motion.div animate={floatingAnimation} className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-amber-500/30 border-4 border-white">
                <Trophy className="w-12 h-12 text-white drop-shadow-sm" />
              </div>
              {/* Pulsing User Badge */}
              <div className="absolute -top-3 -right-3">
                 <span className="relative flex h-10 w-10">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-10 w-10 bg-gradient-to-r from-green-500 to-emerald-600 items-center justify-center border-2 border-white shadow-sm">
                        <Users className="w-5 h-5 text-white" />
                    </span>
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* ✅ Headline with clearer contrast */}
          <motion.h2 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-8 leading-tight tracking-tight"
          >
            Your Competitors Are
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
              Already Preparing.
            </span>
            <span className="block mt-3 text-3xl sm:text-4xl text-gray-500 font-medium">Are You?</span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Don't let this opportunity slip away. Join <span className="text-gray-900 font-bold bg-amber-100 px-2 py-0.5 rounded-md">500+ smart business owners</span> who've already secured their free spot on Industry House.
          </motion.p>

          {/* ✅ CTA Button: Richer gradient and continuous pulse */}
          <motion.div variants={itemVariants}>
            <Button
                onClick={onGetAccess}
                size="lg"
                className="group relative px-12 py-8 text-xl font-bold text-white
                           bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-[length:200%_auto]
                           hover:bg-[right_center]
                           shadow-xl shadow-amber-500/25
                           border border-amber-400/20
                           rounded-2xl overflow-hidden
                           transition-all duration-500 ease-out
                           hover:scale-[1.03] hover:shadow-amber-500/40"
            >
               {/* Subtle continuous pulse effect */}
               <span className="absolute inset-0 rounded-2xl bg-white/20 animate-pulse group-hover:hidden"></span>
               
               <div className="relative flex items-center">
                <Sparkles className="w-6 h-6 mr-3 animate-pulse" />
                Join Industry House – Free Silver Plan
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" />
               </div>
            </Button>
          </motion.div>

          {/* ✅ Optimized Urgency text with icons for faster scanning */}
          <motion.div 
            variants={itemVariants}
            className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-gray-500 text-sm font-medium"
          >
            <span className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-full text-amber-700">
                <Clock className="w-4 h-4" /> Limited free plans available
            </span>
            <span className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-gray-400" /> No credit card required
            </span>
            <span className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-gray-400" /> Cancel anytime
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}