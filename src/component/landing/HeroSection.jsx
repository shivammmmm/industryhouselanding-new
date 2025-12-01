import React from "react";
import heroBg from "../../assets/hero-bg.png"; 
import { Button } from "../ui/button";
import { ArrowRight, Gift, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection({ onGetAccess }) {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">

      {/* ✅ BACKGROUND: SLOW + SUBTLE ANIMATION */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.75,  // ✅ IMAGE THODI DIM
        }}
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }} // ✅ sirf subtle zoom
        transition={{
          duration: 25,  // ✅ slow animation
          ease: "linear",
          repeat: Infinity,
          repeatType: "mirror",
        }}
      />

      {/* ✅ OVERLAY DARKER — TEXT CLEAR DIKHEGA */}
      <div className="absolute inset-0 bg-black/55" />

      {/* ✅ MARQUEE */}
      <div className="absolute top-0 w-full bg-black/85 py-2 z-20 overflow-hidden">
        <div className="marquee-track">
          <p className="marquee-text text-gray-200">
            🚀 MY INDUSTRY HOUSE — INDIA’S BIGGEST B2B PLATFORM — COMING SOON 🚀
          </p>
          <p className="marquee-text text-gray-200">
            🚀 MY INDUSTRY HOUSE — INDIA’S BIGGEST B2B PLATFORM — COMING SOON 🚀
          </p>
        </div>
      </div>

      {/* ✅ CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center flex flex-col items-center justify-center">

        {/* ✅ FREE PLAN BADGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 mt-8 px-6 py-2 bg-green-600 text-white text-sm md:text-base font-semibold rounded-full 
                          shadow-[0_0_18px_#22c55e]">
            <Gift className="w-4 h-4 mr-2 inline" />
            Free Silver Plan Worth ₹15,000
          </div>
        </motion.div>

        {/* ✅ MAIN HEADING — EXTRA CLEAR */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5"
        >
          Welcome To
          <span className="block mt-2 text-amber-400 drop-shadow-xl">
            My Industry House
          </span>
          <span className="block text-gray-100 mt-2">
            India&apos;s Most Powerful B2B Platform
          </span>
        </motion.h1>

        {/* ✅ SUB TEXT — MORE READABLE */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-9 leading-relaxed"
        >
          Connect directly with verified buyers & sellers.
          <span className="font-semibold text-white">
            {" "}No agents. No middlemen. No commission.
          </span>
        </motion.p>

        {/* ✅ CTA BUTTON — SOFT GLOW (NOT OVERPOWERED) */}
        <motion.div
          className="flex justify-center mb-10"
          animate={{
            scale: [1, 1.04, 1],   // ✅ glow kam
          }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <Button
            onClick={onGetAccess}
            size="lg"
            className="group px-12 py-6 text-lg font-bold 
              bg-gradient-to-r from-amber-400 to-yellow-400 
              text-gray-900 shadow-[0_0_35px_#facc15]
              hover:shadow-[0_0_55px_#facc15]
              transition-all duration-300 hover:scale-105 rounded-2xl"
          >
            <Sparkles className="w-5 h-5 mr-3" />
            Get Free Early Access
            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* ✅ TRUST STRIP — HIGH CONTRAST */}
        <motion.div className="flex flex-wrap justify-center gap-4 text-gray-100 text-xs font-medium">
          <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>500+ Businesses Joined</span>
          </div>

          <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span>Pan-India Network</span>
          </div>

          <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
            <span>100% Free Early Access</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
