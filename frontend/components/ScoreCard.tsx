"use client";

import { useEffect, useState } from "react";
import CountUp from "react-countup";
import Confetti from "react-confetti";

interface Props {
  score: number;
}

export default function ScoreCard({ score }: Props) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (score >= 85) {
      setShowConfetti(true);

      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 4500);

      return () => clearTimeout(timer);
    }
  }, [score]);

  let status = "Needs Improvement";
  let gradient = "from-red-500 to-orange-500";

  if (score >= 80) {
    status = "Excellent";
    gradient = "from-green-400 via-emerald-500 to-green-600";
  } else if (score >= 60) {
    status = "Good";
    gradient = "from-yellow-400 to-orange-500";
  }

  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <>
      {showConfetti && (
        <Confetti
          recycle={false}
          numberOfPieces={320}
          gravity={0.22}
        />
      )}

      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-10 shadow-[0_20px_80px_rgba(0,0,0,.35)]">

        {/* background glow */}

        <div className="absolute -top-28 -right-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />

        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-violet-500/20 blur-[120px]" />

        <h2 className="text-center text-3xl font-bold text-white">
          ATS Resume Score
        </h2>

        <div className="mt-10 flex justify-center">

          <div className="relative h-56 w-56">

            {/* Glow */}

            <div
              className={`absolute inset-0 rounded-full bg-gradient-to-r ${gradient} blur-3xl opacity-40 animate-pulse`}
            />

            {/* SVG */}

            <svg
              className="absolute inset-0 -rotate-90"
              width="224"
              height="224"
            >
              <circle
                cx="112"
                cy="112"
                r={radius}
                stroke="rgba(255,255,255,.15)"
                strokeWidth="14"
                fill="none"
              />

              <circle
                cx="112"
                cy="112"
                r={radius}
                stroke="url(#grad)"
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{
                  transition:
                    "stroke-dashoffset 1.6s cubic-bezier(.4,2,.3,1)",
                }}
              />

              <defs>
                <linearGradient
                  id="grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Score */}

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <span className="text-6xl font-extrabold text-white drop-shadow-xl">

                <CountUp
                  end={score}
                  duration={2}
                />

              </span>

              <span className="mt-2 text-sm uppercase tracking-widest text-cyan-300">
                out of 100
              </span>

            </div>

          </div>

        </div>

        <div className="mt-8 text-center">

          <span
            className={`inline-block rounded-full bg-gradient-to-r ${gradient} px-6 py-2 text-lg font-bold text-white shadow-lg`}
          >
            {status}
          </span>

        </div>

        {/* Progress Bar */}

        <div className="mt-10">

          <div className="mb-2 flex justify-between text-sm text-slate-300">
            <span>ATS Compatibility</span>
            <span>{score}%</span>
          </div>

          <div className="h-4 overflow-hidden rounded-full bg-white/10">

            <div
              className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
              style={{
                width: `${score}%`,
                transition: "width 1.5s ease",
              }}
            />

          </div>

        </div>

      </div>
    </>
  );
}