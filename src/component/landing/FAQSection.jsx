import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Is Industry House really free now?",
    answer: "Yes! For early access users, we're offering our Silver Plan (worth ₹15,000) completely FREE. This is our way of thanking businesses who believe in us from day one. After the official launch, regular pricing will apply for new users."
  },
  {
    question: "When will the platform officially launch?",
    answer: "Industry House will officially launch in approximately 60 days. Early access users will get priority access before the public launch, along with their free Silver Plan benefits."
  },
  {
    question: "Who can apply for early access?",
    answer: "Any legitimate business in India can apply - manufacturers, wholesalers, suppliers, distributors, exporters, and industrial service providers. We verify all businesses to maintain quality standards on the platform."
  },
  {
    question: "Will my Silver Plan remain active after launch?",
    answer: "Absolutely! Your free Silver Plan will remain active for the full duration as promised. Early access users get to keep all the benefits they signed up for, even after the platform goes live."
  },
  {
    question: "Is my business data safe?",
    answer: "100% safe. We use bank-level encryption to protect your data. Your business information is never shared with third parties without your consent. Privacy and security are our top priorities."
  },
  {
    question: "Do I need to pay anything later?",
    answer: "The Silver Plan features you get during early access are yours to keep for free. If you want to upgrade to Gold or Platinum plans for additional features in the future, those will have separate pricing - but no pressure!"
  },
  {
    question: "How is Industry House different from other B2B platforms?",
    answer: "We charge ZERO commission on orders, every business is verified, we have AI-powered lead matching, and the platform is built specifically for Indian businesses after studying 1000+ real business problems. No middlemen, no fake leads."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-100 border border-amber-200 rounded-full text-amber-700 text-sm font-medium mb-4">
            <HelpCircle className="w-4 h-4" />
            Common Questions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg">
            Got questions? We&apos;ve got answers
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-gray-50 border rounded-xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-amber-400 shadow-md' : 'border-gray-200'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between text-left px-6 py-5 text-gray-900 font-medium hover:text-amber-600 transition-colors"
              >
                <span className="text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-amber-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}