import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  MapPin,
  Award,
  TrendingUp,
  Building2,
  ShieldCheck,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "500+",
    label: "Businesses Already Joined",
  },
  {
    icon: MapPin,
    number: "10+",
    label: "States Covered",
  },
  {
    icon: Building2,
    number: "15+",
    label: "Industries Represented",
  },
  {
    icon: TrendingUp,
    number: "100%",
    label: "Growth Focused",
  },
];

const trustBadges = [
  { icon: ShieldCheck, text: "Built By Industry Professionals" },
  { icon: Award, text: "Pan-India Network Under Development" },
  { icon: Users, text: "Community of Serious Business Owners" },
];

export default function SocialProofSection() {
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-white via-amber-50 to-white relative overflow-hidden">

      {/* Soft background glow */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-yellow-200/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ✅ Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="p-6 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500 flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6 text-white" />
              </div>

              <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>

              <div className="text-gray-600 text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ✅ Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-3 
                         bg-white border border-gray-200 
                         rounded-full shadow-sm hover:shadow-md 
                         transition-shadow"
            >
              <badge.icon className="w-5 h-5 text-green-600" />
              <span className="text-gray-700 text-sm font-medium">
                {badge.text}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
