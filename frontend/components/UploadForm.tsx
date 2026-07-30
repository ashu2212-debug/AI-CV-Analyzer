"use client";

import { useRef, useState } from "react";
import { UploadCloud, FileText, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface UploadFormProps {
  onAnalyze: (file: File) => void;
  loading: boolean;
}

export default function UploadForm({
  onAnalyze,
  loading,
}: UploadFormProps) {
  const [file, setFile] = useState<File | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = () => {
    if (!file) {
      alert("Please select a PDF resume.");
      return;
    }

    onAnalyze(file);
  };

  return (
    <div className="mt-10">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .6 }}
      >

        <div
          onClick={() => inputRef.current?.click()}
          className="
          group
          relative
          overflow-hidden
          cursor-pointer
          rounded-3xl
          border-2
          border-dashed
          border-cyan-400/40
          bg-white/5
          backdrop-blur-xl
          p-12
          text-center
          transition-all
          duration-500
          hover:border-cyan-400
          hover:-translate-y-1
          hover:shadow-[0_0_45px_rgba(59,130,246,0.35)]
          "
        >

          {/* Animated Glow */}

          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10" />

          {/* Upload Icon */}

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.5,
            }}
            className="
            relative
            w-24
            h-24
            rounded-full
            bg-gradient-to-br
            from-cyan-500
            via-blue-600
            to-violet-600
            flex
            items-center
            justify-center
            mx-auto
            shadow-2xl
            "
          >

            <UploadCloud
              size={46}
              className="text-white"
            />

          </motion.div>

          {/* Heading */}

          <h2 className="text-4xl font-bold text-white mt-8">

            Upload Your Resume

          </h2>

          <p className="text-slate-300 mt-4 text-lg">

            Drag & Drop your ATS Resume here

          </p>

          <p className="text-slate-400">

            or click anywhere to browse

          </p>

          <input
            ref={inputRef}
            hidden
            type="file"
            accept=".pdf"
            onChange={(e) => {
              if (e.target.files?.length) {
                setFile(e.target.files[0]);
              }
            }}
          />

          {/* Selected File */}

          {file && (

            <motion.div
              initial={{ opacity: 0, scale: .8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="
              mt-8
              inline-flex
              items-center
              gap-3
              rounded-2xl
              border
              border-cyan-400/20
              bg-white/10
              backdrop-blur-lg
              px-6
              py-4
              shadow-xl
              "
            >

              <FileText
                size={24}
                className="text-cyan-400"
              />

              <span className="font-semibold text-white">

                {file.name}

              </span>

            </motion.div>

          )}

        </div>

      </motion.div>

      {/* Analyze Button */}

      <motion.button
        whileHover={{
          scale: 1.02
        }}
        whileTap={{
          scale: .98
        }}
        onClick={handleAnalyze}
        disabled={loading}
        className="
        group
        relative
        overflow-hidden
        mt-8
        w-full
        rounded-2xl
        bg-gradient-to-r
        from-cyan-500
        via-blue-600
        to-violet-600
        py-4
        text-lg
        font-bold
        text-white
        shadow-2xl
        transition-all
        duration-300
        disabled:opacity-50
        disabled:cursor-not-allowed
        "
      >

        {/* Shine Effect */}

        <div
          className="
          absolute
          top-0
          -left-1/3
          h-full
          w-1/3
          skew-x-12
          bg-white/20
          transition-all
          duration-700
          group-hover:left-[120%]
          "
        />

        {loading ? (

          <span className="flex items-center justify-center gap-3">

            <div className="h-5 w-5 rounded-full border-2 border-white border-t-transparent animate-spin" />

            AI is analyzing your resume...

          </span>

        ) : (

          <span className="relative z-10 flex items-center justify-center gap-2">

            <Sparkles size={22} />

            Analyze Resume

          </span>

        )}

      </motion.button>

    </div>
  );
}