import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useProjects } from "../hooks/useProjects";
import SearchBar from "../components/SearchBar";

export default function ProjectList() {
  const { data } = useProjects();
  const [query, setQuery] = useState("");

  const filtered = data.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Project Dashboard
      </h1>

      {/* Search Bar */}
      <div className="w-full max-w-md mb-6">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {/* Project List */}
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6">
        {filtered.length > 0 ? (
          <ul className="space-y-4">
            {filtered.map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    {p.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    ID: {p.id}
                  </p>
                </div>
                <Link
                  to={`/projects/${p.id}`}
                  className="text-blue-600 font-medium hover:text-blue-800 transition-colors duration-150"
                >
                  View Details →
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-center py-4">No projects found.</p>
        )}
      </div>
    </div>
  );
}
