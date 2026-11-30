import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projecten } from "@/data/profiel";

export default function ProjectenPage() {
  return (
    <div>
      <PageHeader
        label="Projecten"
        titel="Wat ik gemaakt heb"
        tekst="Per project zie je wat het is, welke technologieën ik gebruikte en wat mijn eigen bijdrage was."
      />
      <div className="grid md:grid-cols-2 gap-6">
        {projecten.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
