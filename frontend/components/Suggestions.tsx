interface SuggestionsProps {
  suggestions: string[];
}

export default function Suggestions({
  suggestions,
}: SuggestionsProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

      <h2 className="text-2xl font-bold text-slate-700 mb-6">
        💡 AI Suggestions
      </h2>

      <div className="space-y-4">

        {suggestions.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-4 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white font-bold">
              ✓
            </div>

            <p className="text-slate-700 leading-6">
              {item}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}