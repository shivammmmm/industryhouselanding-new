import React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Percent,
  Users,
  ShieldOff,
  Eye,
  HeartCrack,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";

// I added 'className' to specific items to create the "Bento Grid" look
const problems = [
  {
    icon: AlertTriangle,
    title: "Fake Enquiries Waste Time",
    description: "You get 50 calls, but 48 are time-wasters. Stop filtering manually.",
    // Making this one TALL and BIG to catch attention
    className: "md:col-span-2 md:row-span-2", 
    gradient: "from-orange-50 to-amber-50",
  },
  {
    icon: Percent,
    title: "High Commission Fees",
    description: "Every deal loses 5–15% in platform commissions.",
    // Making this one WIDE to emphasize the cost
    className: "md:col-span-2",
    gradient: "from-yellow-50 to-orange-50",
  },
  {
    icon: Users,
    title: "Middlemen Issues",
    description: "Brokers cut into your margins.",
    className: "md:col-span-1",
    gradient: "from-white to-orange-50/50",
  },
  {
    icon: ShieldOff,
    title: "No Verification",
    description: "Anyone can pretend to be a buyer.",
    className: "md:col-span-1",
    gradient: "from-white to-orange-50/50",
  },
  {
    icon: Eye,
    title: "Lost in the Crowd",
    description: "Your product is hidden behind thousands of paid listings.",
    // Wide card for visibility issues
    className: "md:col-span-2", 
    gradient: "from-amber-50 to-yellow-50",
  },
  {
    icon: HeartCrack,
    title: "Small Biz Ignored",
    description: "Only big brands get the spotlight.",
    className: "md:col-span-1",
    gradient: "from-white to-orange-50/50",
  },
  {
    icon: CreditCard,
    title: "Hidden Charges",
    description: "Yearly fees with no sales guarantee.",
    className: "md:col-span-1",
    gradient: "from-white to-orange-50/50",
  },
];

export default function ProblemBentoGrid() {
  return (
    <section className="py-24 bg-[#fafafa] relative overflow-hidden">
      
      {/* ✅ Texture: Subtle Dot Pattern Background to remove 'flatness' */}
      <div className="absolute inset-0 h-full w-full bg-[#fafafa] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight"
          >
            Why Business Owners <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-500">
              Are Tired of Old Platforms
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-gray-500"
          >
            The current B2B landscape is broken. Here is exactly what is slowing you down.
          </motion.p>
        </div>

        {/* ✅ THE BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">
          {problems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              className={`
                group relative overflow-hidden rounded-3xl p-8 
                border border-gray-200/60 bg-white 
                hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-500
                ${item.className}
              `}
            >
              {/* Subtle Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10 flex flex-col h-full justify-between">
                
                {/* Header Area */}
                <div>
                  {/* Floating Icon (No box wrapper) */}
                  <div className="mb-4 inline-flex items-center justify-center">
                    <item.icon className="w-10 h-10 text-amber-500 drop-shadow-sm group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-500 font-medium leading-relaxed group-hover:text-gray-700">
                    {item.description}
                  </p>
                </div>

                {/* Decorative Arrow (Only visible on hover) */}
                <div className="absolute top-6 right-6 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-amber-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-16 text-center"
        >
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-gray-900 text-white shadow-xl hover:bg-gray-800 transition-colors cursor-pointer">
                <span className="font-medium">See how we solve this</span>
                <ArrowUpRight className="w-4 h-4" />
            </div>
        </motion.div>

      </div>
    </section>
  );
}