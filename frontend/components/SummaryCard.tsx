import { FileText } from "lucide-react";

interface SummaryCardProps {
  summary: string;
}

export default function SummaryCard({
  summary,
}: SummaryCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8">

      <div className="flex items-center gap-4 mb-6">

        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg">

          <FileText className="text-white" size={28} />

        </div>

        <div>

          <h2 className="text-2xl font-bold text-slate-800">
            Professional Summary
          </h2>

          <p className="text-slate-500">
            AI Generated Career Overview
          </p>

        </div>

      </div>

      <div className="bg-gradient-to-r from-slate-50 to-blue-50 border border-slate-200 rounded-2xl p-6">

        <p className="text-slate-700 leading-8 text-[17px]">
          {summary}
        </p>

      </div>

    </div>
  );
}