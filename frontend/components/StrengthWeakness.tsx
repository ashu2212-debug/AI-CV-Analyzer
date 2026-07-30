interface StrengthWeaknessProps {
  title: string;
  items: string[];
}

export default function StrengthWeakness({
  title,
  items,
}: StrengthWeaknessProps) {
  const isStrength = title.toLowerCase().includes("strength");

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

      <h2 className="text-2xl font-bold text-slate-700 mb-6">
        {title}
      </h2>

      <div className="space-y-4">

        {items.map((item, index) => (
          <div
            key={index}
            className={`flex items-start gap-4 rounded-2xl p-4 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 ${
              isStrength
                ? "bg-gradient-to-r from-emerald-50 to-green-100 border border-green-200"
                : "bg-gradient-to-r from-red-50 to-orange-100 border border-red-200"
            }`}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-white font-bold ${
                isStrength ? "bg-green-500" : "bg-red-500"
              }`}
            >
              {isStrength ? "✓" : "!"}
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