import { Link, useParams } from "react-router-dom";
import { useProjects } from "../hooks/useProjects";

export default function ProjectDetails() {
  const { id } = useParams();
  const { getProjectById } = useProjects();
  const project = getProjectById(id);

  if (!project)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600 text-lg font-medium">Project not found...</p>
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-xl w-full bg-white shadow-lg rounded-2xl p-8 border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b pb-2">
          {project.name}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-8">
          {project.description}
        </p>

        <Link
          to="/"
          className="inline-block px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
        >
          ← Back to Projects
        </Link>
      </div>
    </div>
  );
}
