import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  ArrowUpRight
} from "lucide-react";

// Animation variants for staggering children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const SocialLink = ({ href, icon: Icon }) => (
  <motion.a
    href={href}
    whileHover={{ scale: 1.1, backgroundColor: "#f59e0b", color: "#111827" }}
    whileTap={{ scale: 0.95 }}
    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 transition-colors"
  >
    <Icon className="w-5 h-5" />
  </motion.a>
);

const FooterLink = ({ href, children }) => (
  <li>
    <motion.a 
      href={href}
      className="group flex items-center gap-2 text-gray-400 hover:text-amber-400 transition-colors"
      whileHover={{ x: 5 }}
    >
      <span>{children}</span>
      <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
    </motion.a>
  </li>
);

export default function DynamicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800 relative overflow-hidden">
      {/* Background Texture/Glow - Adds dynamism */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Description - Spans 1 column on LG */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Building2 className="w-7 h-7 text-gray-900" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">Industry House</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-sm">
              Connecting Indian manufacturers and buyers directly. No middlemen, zero commission, 100% transparent B2B trade.
            </p>
            <div className="flex gap-4">
              <SocialLink href="https://www.facebook.com/profile.php?id=61584043376600" icon={Facebook} />
              {/* <SocialLink href="#" icon={Twitter} />
              <SocialLink href="#" icon={Linkedin} /> */}
              <SocialLink href="https://www.instagram.com/myindustryhouse/" icon={Instagram} />
              <SocialLink href="https://www.youtube.com/@Myindustryhouse" icon={Youtube} />
            </div>
          </motion.div>

          {/* Essential Links (Combined for Landing Page) */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-6 text-lg">Useful Links</h4>
            <ul className="space-y-4">
              <FooterLink href="#how-it-works">How It Works</FooterLink>
              <FooterLink href="#pricing">Pricing Plans</FooterLink>
              <FooterLink href="#faqs">FAQs</FooterLink>
              <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
              <FooterLink href="/terms">Terms & Conditions</FooterLink>
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-6 text-lg">Get in Touch</h4>
            <ul className="space-y-5 text-gray-400">
              <li>
                <a href="mailto:myindustryhouse@gmail.com" className="flex items-start gap-3 hover:text-amber-400 transition-colors group">
                  <Mail className="w-5 h-5 mt-1 shrink-0 group-hover:text-amber-500" />
                  <span>myindustryhouse@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+919999999999" className="flex items-start gap-3 hover:text-amber-400 transition-colors group">
                  <Phone className="w-5 h-5 mt-1 shrink-0 group-hover:text-amber-500" />
                  <span>+91 7389654447</span>
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 mt-1 shrink-0 group-hover:text-amber-500 transition-colors" />
                <span>
                  Indore ,
                  Madhya Pradesh, India - 452010
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          variants={itemVariants}
          className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500"
        >
          <p>
            © {currentYear} Industry House. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <span className="text-red-500 animate-pulse">❤️</span> in India for Bharat
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}