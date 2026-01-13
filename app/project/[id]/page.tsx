import ProjectPage from "@/components/project/ProjectPage";

export default function ProjectPageRoute({ params }: { params: { id: string } }) {
  return <ProjectPage projectId={params.id} />;
}

