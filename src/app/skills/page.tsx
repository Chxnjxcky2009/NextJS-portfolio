const skills = [
  { naam: "HTML & CSS", niveau: 80 },
  { naam: "Next.js", niveau: 60 },
  { naam: "C#", niveau: 75 },
  { naam: "Python", niveau: 55 },
  { naam: "MySQL", niveau: 60 },
  { naam: "SQL Server", niveau: 55 },
  { naam: "Power BI", niveau: 50 },
  { naam: "Unity", niveau: 60 },
  { naam: "Git & GitHub", niveau: 60 },
  { naam: "Word, Excel, PowerPoint", niveau: 80 },
];

export default function SkillsPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Skills</h1>

      <div className="grid md:grid-cols-2 gap-x-10 gap-y-6">
        {skills.map((skill) => (
          <div key={skill.naam}>
            <div className="flex justify-between mb-1">
              <span className="text-white">{skill.naam}</span>
              <span className="text-slate-400">{skill.niveau}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" style={{ width: skill.niveau + "%" }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
