// import React, { useState, useEffect } from 'react';
// import { motion } from "framer-motion";
// import { Button } from "../ui/button";
// import { Clock, AlertCircle, ArrowRight, Sparkles } from "lucide-react";

// export default function CountdownSection({ onGetAccess }) {
//   const [timeLeft, setTimeLeft] = useState({
//     days: 45,
//     hours: 0,
//     minutes: 0,
//     seconds: 0
//   });

//   useEffect(() => {
//     // Set launch date to 45 days from now
//     const launchDate = new Date();
//     launchDate.setDate(launchDate.getDate() + 45);

//     const timer = setInterval(() => {
//       const now = new Date();
//       const difference = launchDate - now;

//       if (difference > 0) {
//         setTimeLeft({
//           days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//           hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//           minutes: Math.floor((difference / 1000 / 60) % 60),
//           seconds: Math.floor((difference / 1000) % 60)
//         });
//       }
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const timeBlocks = [
//     { value: timeLeft.days, label: "Days" },
//     { value: timeLeft.hours, label: "Hours" },
//     { value: timeLeft.minutes, label: "Minutes" },
//     { value: timeLeft.seconds, label: "Seconds" }
//   ];

//   return (
//     <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
//       {/* Animated background */}
//       <div className="absolute inset-0">
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-100 rounded-full blur-3xl animate-pulse" />
//       </div>

//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center"
//         >
//           {/* Badge */}
//           <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-100 border border-amber-300 rounded-full text-amber-700 text-sm font-medium mb-6">
//             <Clock className="w-4 h-4" />
//             Launch Countdown
//           </span>

//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Launching In Just
//             <span className="block mt-2 text-amber-500">
//               45 Days
//             </span>
//           </h2>

//           {/* Countdown timer */}
//           <div className="flex justify-center gap-3 sm:gap-6 my-12">
//             {timeBlocks.map((block, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.4, delay: index * 0.1 }}
//                 className="relative"
//               >
//                 <div className="w-20 sm:w-28 h-24 sm:h-32 bg-gradient-to-b from-amber-400 to-amber-500 border border-amber-300 rounded-2xl flex flex-col items-center justify-center shadow-xl">
//                   <span className="text-3xl sm:text-5xl font-bold text-gray-900">
//                     {String(block.value).padStart(2, '0')}
//                   </span>
//                   <span className="text-gray-800 text-xs sm:text-sm font-medium mt-1">
//                     {block.label}
//                   </span>
//                 </div>
//                 {index < timeBlocks.length - 1 && (
//                   <span className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 text-2xl text-amber-600 font-bold">
//                     :
//                   </span>
//                 )}
//               </motion.div>
//             ))}
//           </div>

//           {/* Urgency message */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.3 }}
//             className="mb-10"
//           >
//             <div className="inline-flex items-center gap-3 px-6 py-4 bg-red-50 border border-red-200 rounded-xl">
//               <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
//               <p className="text-gray-700">
//                 Early access will close once all <span className="text-gray-900 font-semibold">free Silver plans</span> are claimed
//               </p>
//             </div>
//           </motion.div>

//           {/* CTA */}
//           <Button
//             onClick={onGetAccess}
//             size="lg"
//             className="group px-10 py-7 text-lg font-semibold bg-gray-900 hover:bg-gray-800 text-white shadow-2xl transition-all duration-300 hover:scale-105"
//           >
//             <Sparkles className="w-5 h-5 mr-2" />
//             Don&apos;t Miss Out – Join Now
//             <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
//           </Button>
//         </motion.div>
//       </div>
//     </section>
//   );
// }