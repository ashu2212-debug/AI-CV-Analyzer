"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

import UploadForm from "@/components/UploadForm";
import ProfileLinks from "@/components/ProfileLinks";
import ResultCard from "@/components/ResultCard";
import LoadingScreen from "@/components/LoadingScreen";

import api from "@/services/api";
import { ResumeResult } from "@/types/result";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [result, setResult] = useState<ResumeResult | null>(null);

  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");
  const [tableau, setTableau] = useState("");
  const [powerbi, setPowerbi] = useState("");

  const resultRef = useRef<HTMLDivElement>(null);

  // Scroll only after loader disappears
  useEffect(() => {
    if (result && !showLoader) {
      setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 120);
    }
  }, [result, showLoader]);

  const analyzeResume = async (file: File) => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("linkedin", linkedin);
    formData.append("github", github);
    formData.append("tableau", tableau);
    formData.append("powerbi", powerbi);

    try {
      setLoading(true);
      setShowLoader(true);

      const response = await api.post("/analyze", formData);

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Error connecting to backend.");
    } finally {
      setLoading(false);
      setShowLoader(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">

      {/* Loading Overlay */}
      {showLoader && <LoadingScreen />}

      {/* Background */}
      <div className="absolute inset-0 -z-10">

        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />

        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      </div>

      <div className="max-w-6xl mx-auto px-6 py-14">

        {/* Hero */}

        <motion.div
          initial={{ opacity: 0, y: -35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          className="text-center"
        >

          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 px-5 py-2 rounded-full text-white mb-6 shadow-lg">

            🚀 AI Powered Resume Intelligence

          </div>

          <h1 className="text-6xl font-extrabold text-white tracking-tight">

            AI CV Analyzer

          </h1>

          <p className="text-slate-300 text-xl mt-6 max-w-3xl mx-auto leading-8">

            Upload your Resume and receive an

            <span className="text-cyan-400 font-semibold">

              {" "}AI-powered ATS score

            </span>

            , skill-gap analysis,
            profile evaluation,
            and personalized career recommendations.

          </p>

        </motion.div>

        {/* Upload Section */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          className="mt-14 space-y-8"
        >

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

            <UploadForm
              onAnalyze={analyzeResume}
              loading={loading}
            />

          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

            <ProfileLinks
              linkedin={linkedin}
              github={github}
              tableau={tableau}
              powerbi={powerbi}
              setLinkedin={setLinkedin}
              setGithub={setGithub}
              setTableau={setTableau}
              setPowerbi={setPowerbi}
            />

          </div>

        </motion.div>

        {/* Result */}

        <div ref={resultRef}>

          {result && (

            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: .55,
                ease: "easeOut",
              }}
              className="mt-16"
            >

              <ResultCard result={result} />

            </motion.div>

          )}

        </div>

      </div>

    </main>
  );
}