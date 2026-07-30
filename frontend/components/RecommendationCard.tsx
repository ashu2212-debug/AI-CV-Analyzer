"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface Props {
  recommendations: string[];
}

export default function RecommendationCard({
  recommendations,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: .6 }}
      viewport={{ once: true }}
      className="
      card
      relative
      overflow-hidden
      "
    >
      {/* Background Glow */}

      <div className="absolute -top-20 -right-20 w-56 h-56 bg-cyan-500/20 rounded-full blur-3xl" />

      <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-violet-500/20 rounded-full blur-3xl" />

      <div className="relative">

        <h2 className="flex items-center gap-3 text-3xl font-bold mb-8">

          <Sparkles className="text-cyan-400" />

          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">

            Recommended SMARTIFF AI Services

          </span>

        </h2>

        <div className="space-y-4">

          {recommendations.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{
                scale: 1.02,
                x: 6,
              }}
              className="
              flex
              items-center
              gap-4

              rounded-2xl

              border
              border-white/10

              bg-white/5

              backdrop-blur-xl

              p-5

              hover:border-cyan-400/40

              hover:bg-cyan-500/10

              transition-all

              duration-300

              shadow-lg
              "
            >

              <div
                className="
                w-10
                h-10

                rounded-full

                bg-gradient-to-br

                from-cyan-500

                to-violet-600

                flex

                items-center

                justify-center

                text-white

                font-bold
                "
              >

                ✓

              </div>

              <span className="text-white text-lg font-medium">

                {item}

              </span>

            </motion.div>

          ))}

        </div>

      </div>

    </motion.div>
  );
}