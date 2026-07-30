interface Props {
  breakdown: {
    skills_match: number;
    ats_compatibility: number;
    projects: number;
    resume_quality: number;
  };
}

export default function ScoreBreakdown({ breakdown }: Props) {
  return (
    <div className="card p-6">

      <h2 className="text-2xl font-bold mb-6">
        📊 Score Breakdown
      </h2>

      <div className="space-y-6">

        {/* Skills */}

        <div>
          <div className="flex justify-between mb-2">
            <span>Skills Match</span>
            <span>{breakdown.skills_match}/35</span>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-3">
            <div
              className="bg-green-500 h-3 rounded-full"
              style={{
                width: `${(breakdown.skills_match / 35) * 100}%`
              }}
            />
          </div>
        </div>

        {/* ATS */}

        <div>
          <div className="flex justify-between mb-2">
            <span>ATS Compatibility</span>
            <span>{breakdown.ats_compatibility}/25</span>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-3">
            <div
              className="bg-blue-500 h-3 rounded-full"
              style={{
                width: `${(breakdown.ats_compatibility / 25) * 100}%`
              }}
            />
          </div>
        </div>

        {/* Projects */}

        <div>
          <div className="flex justify-between mb-2">
            <span>Projects</span>
            <span>{breakdown.projects}/20</span>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-3">
            <div
              className="bg-purple-500 h-3 rounded-full"
              style={{
                width: `${(breakdown.projects / 20) * 100}%`
              }}
            />
          </div>
        </div>

        {/* Resume */}

        <div>
          <div className="flex justify-between mb-2">
            <span>Resume Quality</span>
            <span>{breakdown.resume_quality}/20</span>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-3">
            <div
              className="bg-orange-500 h-3 rounded-full"
              style={{
                width: `${(breakdown.resume_quality / 20) * 100}%`
              }}
            />
          </div>
        </div>

      </div>

    </div>
  );
}