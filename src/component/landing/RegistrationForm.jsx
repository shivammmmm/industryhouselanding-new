import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import {
  User,
  Building2,
  Phone,
  Mail,
  Briefcase,
  MapPin,
  Sparkles,
  CheckCircle2,
  Loader2,
  Gift,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

// --- Constants ---
const businessTypes = [
  "Manufacturer",
  "Wholesaler",
  "Supplier",
  "Distributor",
  "Exporter",
  "Industrial Service Provider",
  "Other",
];

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh"
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
};

// --- Reusable Input Component ---
const FormInput = ({ label, icon: Icon, ...props }) => (
  <motion.div variants={itemVariants}>
    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-2">
      <Icon className="w-4 h-4 text-amber-600" /> {label}
    </label>
    <div className="relative group">
        <input
        {...props}
        className="w-full h-12 px-4 rounded-xl border-2 border-gray-100 bg-white/80 backdrop-blur-sm
                    text-gray-900 placeholder:text-gray-400
                    transition-all duration-300 ease-in-out
                    focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none
                    group-hover:border-gray-300"
        />
    </div>
  </motion.div>
);

const FormSelect = ({ label, icon: Icon, options, ...props }) => (
  <motion.div variants={itemVariants}>
    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-2">
      <Icon className="w-4 h-4 text-amber-600" /> {label}
    </label>
    <div className="relative group">
        <select
        {...props}
        className="w-full h-12 px-4 rounded-xl border-2 border-gray-100 bg-white/80 backdrop-blur-sm
                    text-gray-900 cursor-pointer
                    transition-all duration-300 ease-in-out
                    focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none
                    group-hover:border-gray-300 appearance-none"
        >
        {props.children}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
            <svg className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
        </div>
    </div>
  </motion.div>
);


export default function RegistrationForm({ formRef }) {
  const [formData, setFormData] = useState({
    full_name: "", business_name: "", mobile_number: "", email: "", business_type: "", city: "", state: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycby93avYESGb5gxsJScedrQXp5HaZPToh8wJ0S08CmsBF2wHF_wa15sPN65t436N1w/exec";

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobile_number") {
      setFormData((prev) => ({ ...prev, [name]: value.replace(/\D/g, "").slice(0, 10) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (Object.values(formData).some(val => !val)) {
      setError("Please fill all required fields"); return;
    }
    if (!/^[6-9]\d{9}$/.test(formData.mobile_number)) {
      setError("Please enter a valid 10-digit mobile number starting with 6-9"); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address"); return;
    }

    setIsSubmitting(true);
    try {
      const formBody = new FormData();
      Object.keys(formData).forEach((key) => formBody.append(key, formData[key]));
      formBody.append("timestamp", new Date().toLocaleString());
      await fetch(SCRIPT_URL, { method: "POST", body: formBody, mode: "no-cors" });
      setIsSuccess(true);
      setFormData({ full_name: "", business_name: "", mobile_number: "", email: "", business_type: "", city: "", state: "" });
    } catch (err) {
      setError("Something went wrong. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Success View ---
  if (isSuccess) {
    return (
      <section ref={formRef} className="py-24 relative overflow-hidden bg-gray-50">
         {/* Background blobs - Kept Green for Success */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-green-200/40 rounded-full blur-3xl mix-blend-multiply animate-blob filter"></div>
            <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000 filter"></div>
        </div>

        <div className="max-w-2xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="text-center p-12 bg-white/90 backdrop-blur-xl border-2 border-green-100 rounded-[2.5rem] shadow-2xl shadow-green-900/5"
          >
            <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{type: "spring", stiffness: 200, delay: 0.2}}
                className="w-20 h-20 mx-auto bg-gradient-to-tr from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/30"
            >
              <CheckCircle2 className="w-10 h-10 text-white" />
            </motion.div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
              You're In! 🎉
            </h3>
            <p className="text-lg text-green-700 mb-2 font-semibold">
              Your Free Silver Plan is Reserved
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We've received your details. Our team will verify your business and contact you shortly.
            </p>

            <motion.div 
                animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut"}}
                className="inline-flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-100 border border-green-200 rounded-2xl text-green-800 shadow-sm"
            >
              <Gift className="w-6 h-6 text-green-600" />
              <span className="font-bold text-lg">₹15,000 Plan Secured</span>
            </motion.div>
            
            <button 
              onClick={() => setIsSuccess(false)}
              className="group flex items-center justify-center mx-auto mt-10 text-sm font-medium text-gray-500 hover:text-green-700 transition-colors"
            >
              Register another business <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"/>
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  // --- Form View ---
  return (
    <section
      ref={formRef}
      className="py-24 relative overflow-hidden bg-gray-50"
      id="registration-form"
    >
      {/* Background Effects - Kept Amber for consistency */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-amber-200/30 rounded-full blur-3xl mix-blend-multiply animate-blob filter"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-orange-200/30 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000 filter"></div>
          <div className="absolute top-[40%] left-[30%] w-[30rem] h-[30rem] bg-yellow-200/20 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-4000 filter"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <motion.span 
             whileHover={{ scale: 1.05 }}
             className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200/50 rounded-full text-amber-800 text-sm font-bold mb-6 shadow-sm"
          >
            <Gift className="w-4 h-4" />
            Limited Time Early Access
          </motion.span>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
            Register to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">Get Started</span>
          </h2>

          <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
            Secure your spot now and start receiving genuine business enquiries before the public launch.
          </p>
        </motion.div>

        <motion.form
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="p-8 sm:p-12 bg-white/80 backdrop-blur-xl border border-white/40 rounded-[2.5rem] shadow-2xl shadow-amber-900/10 relative overflow-hidden"
        >
           <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <FormInput label="Full Name *" icon={User} name="full_name" value={formData.full_name} onChange={handleChange} placeholder="John Doe" />
            <FormInput label="Business Name *" icon={Building2} name="business_name" value={formData.business_name} onChange={handleChange} placeholder="Acme Industries" />
            <FormInput label="Mobile Number *" icon={Phone} name="mobile_number" value={formData.mobile_number} onChange={handleChange} placeholder="9876543210" type="tel" maxLength="10"/>
            <FormInput label="Email *" icon={Mail} name="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" type="email" />
            
            <FormSelect label="Business Type *" icon={Briefcase} name="business_type" value={formData.business_type} onChange={handleChange}>
                <option value="">Select your business type</option>
                {businessTypes.map((type) => (<option key={type} value={type}>{type}</option>))}
            </FormSelect>
             <FormInput label="City *" icon={MapPin} name="city" value={formData.city} onChange={handleChange} placeholder="Mumbai" />

            <div className="sm:col-span-2">
                 <FormSelect label="State *" icon={MapPin} name="state" value={formData.state} onChange={handleChange}>
                    <option value="">Select your state</option>
                    {indianStates.map((state) => (<option key={state} value={state}>{state}</option>))}
                </FormSelect>
            </div>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-center flex items-center justify-center gap-3 font-medium">
              <AlertCircle className="w-6 h-6 flex-shrink-0" />
              {error}
            </motion.div>
          )}

          <motion.div variants={itemVariants} className="mt-10">
            <Button
              type="submit"
              disabled={isSubmitting}
              // ✅ CHANGED: Button is now a dynamic blue gradient
              className="w-full py-7 text-xl font-bold text-white
                         bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-[length:200%_auto]
                         hover:bg-[right_center]
                         rounded-2xl shadow-xl shadow-blue-500/30
                         border border-blue-500/20
                         transition-all duration-500 ease-out
                         hover:scale-[1.01] hover:shadow-blue-500/50
                         disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                  Securing your spot...
                </>
              ) : (
                <>
                 <Sparkles className="w-6 h-6 mr-3 animate-pulse" />
                 Get Free Early Access Now
                </>
              )}
            </Button>
          </motion.div>

          <p className="text-center text-gray-500 text-sm mt-6 flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-green-500"><path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" /></svg>
            Your data is encrypted and secure.
          </p>
        </motion.form>
      </div>
    </section>
  );
}