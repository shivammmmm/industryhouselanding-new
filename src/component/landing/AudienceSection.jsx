import React from "react";
import { motion } from "framer-motion";
import {
  Factory,
  Warehouse,
  Package,
  Truck,
  Globe,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

const audiences = [
  {
    icon: Factory,
    title: "Manufacturers",
    description: "Sell your products directly to verified buyers across India",
    className: "md:col-span-1",
    gradient: "from-blue-50 to-cyan-50",
    textColor: "text-blue-500",
  },
  {
    icon: Warehouse,
    title: "Wholesalers",
    description: "Grow your network with trusted suppliers & retailers",
    className: "md:col-span-1",
    gradient: "from-purple-50 to-pink-50",
    textColor: "text-purple-500",
  },
  {
    icon: Package,
    title: "Suppliers",
    description: "Connect with businesses looking for long-term supply partners",
    className: "md:col-span-1",
    gradient: "from-cyan-50 to-teal-50",
    textColor: "text-cyan-500",
  },
  {
    icon: Truck,
    title: "Distributors",
    description: "Discover new brands and products to expand your business",
    className: "md:col-span-1",
    gradient: "from-green-50 to-emerald-50",
    textColor: "text-green-500",
  },
  {
    icon: Globe,
    title: "Exporters",
    description: "Show your products to buyers from India & abroad",
    className: "md:col-span-1",
    gradient: "from-orange-50 to-amber-50",
    textColor: "text-orange-500",
  },
  {
    icon: Wrench,
    title: "Industrial Service Providers",
    description: "Offer your services directly to manufacturers who need them",
    className: "md:col-span-1",
    gradient: "from-rose-50 to-red-50",
    textColor: "text-rose-500",
  },
];

export default function AudienceBentoSection() {
  return (
    <section className="py-24 bg-[#fafafa] relative overflow-hidden">
      
      {/* Texture Background */}
      <div className="absolute inset-0 h-full w-full bg-[#fafafa] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ✅ Heading (Updated title) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider uppercase rounded-full bg-amber-100 text-amber-700"
           >
             Who Is It For?
           </motion.span>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight"
          >
            Why Join <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
              My Industry House?
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-gray-500"
          >
            If you are in any kind of B2B business in India, this platform is made for you.
          </motion.p>
        </div>

        {/* ✅ THE BENTO GRID (Consistent Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)] mb-16">
          {audiences.map((item, index) => (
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

      </div>
    </section>
  );
}