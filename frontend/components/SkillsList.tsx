interface SkillsListProps {
  title: string;
  skills: string[];
}

export default function SkillsList({
  title,
  skills,
}: SkillsListProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

      <h2 className="text-2xl font-bold text-slate-700 mb-6">
        {title}
      </h2>

      <div className="flex flex-wrap gap-3">

        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium shadow hover:scale-105 transition"
          >
            {skill}
          </span>
        ))}

      </div>

    </div>
  );
}