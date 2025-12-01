import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import {
  PackageOpen,
  MessagesSquare,
  BellRing,
  ShieldCheck,
  LineChart,
  Megaphone,
  LifeBuoy,
  Gift,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const features = [
  { icon: PackageOpen, text: "List up to 5 products easily", highlight: false },
  { icon: MessagesSquare, text: "Get direct buyer enquiries", highlight: false },
  { icon: BellRing, text: "Instant lead alerts on Email & SMS", highlight: false },
  { icon: ShieldCheck, text: "Verified business profile badge", highlight: true },
  { icon: LineChart, text: "Simple dashboard to track leads", highlight: false },
  { icon: Megaphone, text: "Extra visibility for 30 days", highlight: true },
  { icon: LifeBuoy, text: "Customer support when you need help", highlight: false },
];

export default function SilverPlanSection({ onGetAccess }) {
  return (
    <section className="py-20 sm:py-24 bg-[#fafafa] relative overflow-hidden">
      
      {/* Texture Background */}
      <div className="absolute inset-0 h-full w-full bg-[#fafafa] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* ✅ Main Card with more organic feel */}
          <div className="relative p-8 sm:p-12 bg-white/80 backdrop-blur-xl border border-gray-200 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-amber-500/5">
             {/* Subtle top highlight for glass effect */}
             <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>

            {/* ✅ Soft Light Badge */}
            <div className="flex justify-center mb-8">
              <span className="inline-flex items-center gap-2 px-5 py-2 bg-amber-100/50 border border-amber-200/50 rounded-full text-amber-700 font-semibold shadow-sm text-sm">
                <Gift className="w-4 h-4" />
                Limited Time Free Access
              </span>
            </div>

            {/* ✅ Title */}
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
                What You Get in the
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                  Free Silver Plan
                </span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
                Everything you need to start receiving genuine business enquiries – without paying anything.
              </p>
            </div>

            {/* ✅ Features Grid - More organic layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-4 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 hover:shadow-md ${
                    feature.highlight
                      ? "bg-amber-50/50 border-amber-200/50 hover:border-amber-300"
                      : "bg-white border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-transform duration-300 hover:scale-110 ${
                      feature.highlight
                        ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white"
                        : "bg-gray-50 text-gray-700 border border-gray-200"
                    }`}
                  >
                    <feature.icon className="w-6 h-6" />
                  </div>

                  <span
                    className={`text-base font-medium ${
                      feature.highlight ? "text-gray-900" : "text-gray-700"
                    }`}
                  >
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* ✅ Price Highlight (Cleaner & More Modern) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mb-10"
            >
              <div className="inline-block p-8 bg-white border border-gray-200/80 rounded-[2rem] shadow-xl shadow-green-500/5 relative overflow-hidden group">
                 {/* Subtle green glow on hover */}
                 <div className="absolute inset-0 bg-green-50/0 transition-colors duration-500 group-hover:bg-green-50/30"></div>
                <div className="relative z-10 flex items-center justify-center gap-6 flex-wrap">
                  <div className="text-center">
                    <span className="block text-sm text-gray-400 font-medium mb-1">Regular Price</span>
                    <span className="text-3xl text-gray-400 line-through decoration-red-500/50">
                      ₹15,000
                    </span>
                  </div>
                  <ArrowRight className="w-8 h-8 text-green-500/50 hidden sm:block" />
                  <div className="text-center">
                    <span className="block text-sm text-green-600 font-medium mb-1">Your Price</span>
                    <span className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
                      FREE
                    </span>
                  </div>
                </div>
                <p className="relative z-10 text-green-700 mt-4 text-sm font-semibold tracking-wider uppercase">
                  For early users only
                </p>
              </div>
            </motion.div>

            {/* ✅ CTA (Changed to Blue Gradient) */}
            <div className="text-center">
              <Button
                onClick={onGetAccess}
                size="lg"
                className="group px-12 py-7 text-xl font-bold text-white
                         bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-[length:200%_auto]
                         hover:bg-[right_center]
                         rounded-2xl shadow-xl shadow-blue-500/30
                         border border-blue-500/20
                         transition-all duration-500 ease-out
                         hover:scale-[1.02] hover:shadow-blue-500/50"
              >
                <Sparkles className="w-6 h-6 mr-3 animate-pulse" />
                Get Free Silver Access
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}