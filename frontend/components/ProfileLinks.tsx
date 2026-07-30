"use client";

import { motion } from "framer-motion";

interface Props {
  linkedin: string;
  github: string;
  tableau: string;
  powerbi: string;

  setLinkedin: (v: string) => void;
  setGithub: (v: string) => void;
  setTableau: (v: string) => void;
  setPowerbi: (v: string) => void;
}

export default function ProfileLinks({
  linkedin,
  github,
  tableau,
  powerbi,
  setLinkedin,
  setGithub,
  setTableau,
  setPowerbi,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="card mt-10 p-8"
    >
      <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
        🔗 Professional Profile Links
      </h2>

      <p className="text-slate-400 mb-8">
        Connect your public profiles to enrich AI analysis.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        {/* LinkedIn */}

        <div>
          <label className="block text-sm font-semibold text-cyan-300 mb-2">
            💼 LinkedIn
          </label>

          <input
            type="url"
            placeholder="https://linkedin.com/in/username"
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
            className="
            w-full
            rounded-2xl
            border
            border-slate-300
            bg-white/80
            px-5
            py-4
            text-slate-700
            placeholder:text-slate-400
            focus:outline-none
            focus:ring-2
            focus:ring-cyan-400
            focus:border-cyan-400
            transition-all
            "
          />
        </div>

        {/* GitHub */}

        <div>
          <label className="block text-sm font-semibold text-cyan-300 mb-2">
            💻 GitHub
          </label>

          <input
            type="url"
            placeholder="https://github.com/username"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className="
            w-full
            rounded-2xl
            border
            border-slate-300
            bg-white/80
            px-5
            py-4
            text-slate-700
            placeholder:text-slate-400
            focus:outline-none
            focus:ring-2
            focus:ring-cyan-400
            focus:border-cyan-400
            transition-all
            "
          />
        </div>

        {/* Tableau */}

        <div>
          <label className="block text-sm font-semibold text-cyan-300 mb-2">
            📊 Tableau
          </label>

          <input
            type="url"
            placeholder="https://public.tableau.com/..."
            value={tableau}
            onChange={(e) => setTableau(e.target.value)}
            className="
            w-full
            rounded-2xl
            border
            border-slate-300
            bg-white/80
            px-5
            py-4
            text-slate-700
            placeholder:text-slate-400
            focus:outline-none
            focus:ring-2
            focus:ring-cyan-400
            focus:border-cyan-400
            transition-all
            "
          />
        </div>

        {/* Power BI */}

        <div>
          <label className="block text-sm font-semibold text-cyan-300 mb-2">
            📈 Power BI
          </label>

          <input
            type="url"
            placeholder="https://app.powerbi.com/..."
            value={powerbi}
            onChange={(e) => setPowerbi(e.target.value)}
            className="
            w-full
            rounded-2xl
            border
            border-slate-300
            bg-white/80
            px-5
            py-4
            text-slate-700
            placeholder:text-slate-400
            focus:outline-none
            focus:ring-2
            focus:ring-cyan-400
            focus:border-cyan-400
            transition-all
            "
          />
        </div>

      </div>

      <div className="mt-8 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 p-4">
        <p className="text-sm text-slate-500">
          💡 These profile links are optional. If provided, the AI can analyze
          your public profiles along with your resume to generate more accurate
          recommendations.
        </p>
      </div>
    </motion.div>
  );
}