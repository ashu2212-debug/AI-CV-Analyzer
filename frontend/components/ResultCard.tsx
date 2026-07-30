"use client";

import { motion } from "framer-motion";

import { ResumeResult } from "@/types/result";

import ScoreCard from "./ScoreCard";
import SummaryCard from "./SummaryCard";
import SkillsList from "./SkillsList";
import Suggestions from "./Suggestions";
import StrengthWeakness from "./StrengthWeakness";
import RecommendationCard from "./RecommendationCard";
import ScoreBreakdown from "./ScoreBreakdown";

interface ResultCardProps {
  result: ResumeResult;
}

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

export default function ResultCard({
  result,
}: ResultCardProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="mt-14 space-y-8"
    >
      {/* ATS Score */}

      <motion.div variants={item}>
        <ScoreCard score={result.score} />
      </motion.div>

      {/* Score Breakdown */}

      {result.score_breakdown && (
        <motion.div variants={item}>
          <ScoreBreakdown
            breakdown={result.score_breakdown}
          />
        </motion.div>
      )}

      {/* Summary */}

      <motion.div variants={item}>
        <SummaryCard
          summary={result.summary}
        />
      </motion.div>

      {/* Skills */}

      <div className="grid lg:grid-cols-2 gap-8">

        <motion.div variants={item}>
          <SkillsList
            title="✅ Detected Skills"
            skills={result.skills}
          />
        </motion.div>

        <motion.div variants={item}>
          <SkillsList
            title="⚠ Missing Skills"
            skills={result.missing_skills}
          />
        </motion.div>

      </div>

      {/* Strengths & Weaknesses */}

      <div className="grid lg:grid-cols-2 gap-8">

        <motion.div variants={item}>
          <StrengthWeakness
            title="💪 Strengths"
            items={result.strengths}
          />
        </motion.div>

        <motion.div variants={item}>
          <StrengthWeakness
            title="❌ Weaknesses"
            items={result.weaknesses}
          />
        </motion.div>

      </div>

      {/* Suggestions */}

      <motion.div variants={item}>
        <Suggestions
          suggestions={result.suggestions}
        />
      </motion.div>

      {/* AI Services */}

      {result.recommendations &&
        result.recommendations.length > 0 && (

          <motion.div variants={item}>
            <RecommendationCard
              recommendations={result.recommendations}
            />
          </motion.div>

      )}

    </motion.div>
  );
}