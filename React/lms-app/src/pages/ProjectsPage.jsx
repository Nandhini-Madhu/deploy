import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiClient, { unwrap } from "../api/client";
import ProjectForm from "../components/ProjectForm";

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);

  const fetchProjects = async () => {
    const response = await apiClient.get("/projects");
    setProjects(unwrap(response) || []);
  };

  useEffect(() => {
    apiClient.get("/projects").then((response) => {
      setProjects(unwrap(response) || []);
    });
  }, []);

  const createProject = async (payload, resetForm) => {
    try {
      setError("");
      await apiClient.post("/projects", payload);
      resetForm();
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project.");
    }
  };

  const updateProject = async (payload) => {
    try {
      setError("");
      await apiClient.put(`/projects/${editing._id}`, payload);
      setEditing(null);
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update project.");
    }
  };

  const removeProject = async (projectId) => {
    if (!window.confirm("Delete this project and its tasks?")) {
      return;
    }
    await apiClient.delete(`/projects/${projectId}`);
    fetchProjects();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        {editing ? (
          <ProjectForm
            initialValues={editing}
            submitLabel="Update Project"
            onSubmit={updateProject}
            onCancel={() => setEditing(null)}
          />
        ) : (
          <ProjectForm onSubmit={createProject} />
        )}
        {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
      </div>
      <div className="space-y-3 lg:col-span-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-2xl font-bold text-slate-800">Projects Portfolio</h2>
          <p className="text-sm text-slate-500">Manage active initiatives and monitor ownership</p>
        </div>
        {projects.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-600">
            No projects available.
          </div>
        ) : (
          projects.map((project) => (
            <div key={project._id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">{project.title}</h3>
                  <p className="text-sm text-slate-600">{project.description || "No description"}</p>
                  <p className="mt-2 text-xs text-slate-500">Owner: {project.createdBy || "System"}</p>
                </div>
                <div className="flex gap-2">
                  <Link
                    to={`/projects/${project._id}`}
                    className="rounded-md border border-indigo-600 px-3 py-1 text-sm text-indigo-700 hover:bg-indigo-50"
                  >
                    View Details
                  </Link>
                  <button className="rounded-md border px-3 py-1 text-sm hover:bg-slate-50" onClick={() => setEditing(project)}>
                    Edit
                  </button>
                  <button
                    className="rounded-md border border-red-200 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
                    onClick={() => removeProject(project._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProjectsPage;
