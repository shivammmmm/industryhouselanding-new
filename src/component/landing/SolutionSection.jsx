import React from "react";
import { motion } from "framer-motion";
import {
  Link2,
  ShieldCheck,
  BadgePercent,
  Brain,
  Sliders,
  LayoutDashboard,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

// ✅ Data updated to fix the grid gap
const solutions = [
  {
    // Placement: Row 1, Col 1-2
    icon: Link2,
    title: "Direct Buyer-Seller Connection",
    description: "No middlemen, no agents. Talk directly with genuine buyers via chat or call.",
    className: "md:col-span-2", 
    gradient: "from-blue-50 to-cyan-50",
    textColor: "text-blue-500",
  },
  {
    // Placement: Row 1-2, Col 3 (Right side tall card)
    icon: BadgePercent,
    title: "Zero Commission on Orders",
    description: "You keep 100% of your profit. We never charge a cut on your deals.",
    className: "md:row-span-2", 
    gradient: "from-amber-50 to-orange-50",
    textColor: "text-amber-500",
  },
  {
    // Placement: Row 2, Col 1
    icon: ShieldCheck,
    title: "100% Verified Profiles",
    description: "GST-verified businesses only. No fake buyers, no wasted time.",
    className: "md:col-span-1",
    gradient: "from-green-50 to-emerald-50",
    textColor: "text-emerald-500",
  },
  {
    // ✅ FIX IS HERE: Changed from md:col-span-2 to md:col-span-1
    // Placement: Row 2, Col 2 (Fills the center gap perfectly)
    icon: Brain,
    title: "Smart AI Lead Matching",
    description: "Our algorithm finds buyers looking for exactly what you manufacture.",
    className: "md:col-span-1", 
    gradient: "from-purple-50 to-pink-50",
    textColor: "text-purple-500",
  },
  {
    // Placement: Row 3, Col 1
    icon: Sliders,
    title: "Visibility Control",
    description: "Boost or hide products anytime.",
    className: "md:col-span-1",
    gradient: "from-indigo-50 to-blue-50",
    textColor: "text-indigo-500",
  },
  {
    // Placement: Row 3, Col 2
    icon: LayoutDashboard,
    title: "Powerful Dashboard",
    description: "Manage leads and products in one panel.",
    className: "md:col-span-1",
    gradient: "from-cyan-50 to-teal-50",
    textColor: "text-cyan-500",
  },
  {
    // Placement: Row 3, Col 3
    icon: MapPin,
    title: "Built for Bharat",
    description: "Designed specifically for Indian MSMEs.",
    className: "md:col-span-1",
    gradient: "from-rose-50 to-red-50",
    textColor: "text-rose-500",
  },
];

export default function SolutionBentoSection() {
  return (
    <section className="py-24 bg-[#fafafa] relative overflow-hidden">
      
      {/* Texture Background */}
      <div className="absolute inset-0 h-full w-full bg-[#fafafa] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider uppercase rounded-full bg-amber-100 text-amber-700"
           >
             The New Way
           </motion.span>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight"
          >
            How We Solve The <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
              B2B Gridlock
            </span>
          </motion.h2>
        </div>

        {/* ✅ THE BENTO GRID - Now perfectly aligned */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)] mb-16">
          {solutions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className={`
                group relative overflow-hidden rounded-3xl p-8 
                border border-gray-200/80 bg-white 
                hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500
                flex flex-col justify-between
                ${item.className}
              `}
            >
              {/* Hover Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Arrow Icon */}
              <div className={`absolute top-6 right-6 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 ${item.textColor}`}>
                  <ArrowUpRight className="w-6 h-6" />
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-5 inline-flex items-center justify-center">
                  <item.icon className={`w-12 h-12 ${item.textColor} drop-shadow-sm group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300`} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-black transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 font-medium leading-relaxed group-hover:text-gray-700">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

         {/* Trust Line */}
         <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/80 backdrop-blur-md border border-gray-200 rounded-full shadow-sm">
            <ShieldCheck className="w-6 h-6 text-green-500" />
            <p className="text-gray-700 font-medium">
              Built based on feedback from{" "}
              <span className="text-gray-900 font-extrabold">
                1000+ Indian Manufacturers
              </span>
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}