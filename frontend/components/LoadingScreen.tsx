"use client";

import { motion } from "framer-motion";
import { BrainCircuit } from "lucide-react";

const steps = [
  "Extracting Resume...",
  "Reading Skills...",
  "Checking ATS Compatibility...",
  "Analyzing GitHub & Profiles...",
  "Generating AI Suggestions...",
];

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center"
    >
      <div className="text-center w-full max-w-lg px-6">

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 6,
            ease: "linear",
          }}
          className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 flex items-center justify-center mx-auto shadow-2xl"
        >
          <BrainCircuit size={45} className="text-white" />
        </motion.div>

        <h1 className="text-4xl font-bold text-white mt-8">
          AI is Analyzing...
        </h1>

        <p className="text-slate-400 mt-3">
          Please wait while we analyze your resume.
        </p>

        {/* Progress Bar */}

        <div className="mt-10 h-4 rounded-full bg-slate-700 overflow-hidden">

          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 4,
              ease: "easeInOut",
            }}
          />

        </div>

        <div className="mt-10 space-y-4 text-left">

          {steps.map((step, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: index * .6,
              }}
              className="flex items-center gap-3 text-white"
            >

              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                }}
                className="w-3 h-3 rounded-full bg-cyan-400"
              />

              {step}

            </motion.div>

          ))}

        </div>

      </div>
    </motion.div>
  );
}