import { useEffect, useMemo, useState } from "react";
import apiClient, { unwrap } from "../api/client";
import TaskForm from "../components/TaskForm";
import TaskDetailsModal from "../components/TaskDetailsModal";

const statuses = ["To Do", "In Progress", "Done"];

function KanbanPage() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filterProject, setFilterProject] = useState("");

  const fetchData = async () => {
    const [projectResponse, taskResponse] = await Promise.all([
      apiClient.get("/projects"),
      apiClient.get("/tasks"),
    ]);
    setProjects(unwrap(projectResponse) || []);
    setTasks(unwrap(taskResponse) || []);
  };

  useEffect(() => {
    Promise.all([apiClient.get("/projects"), apiClient.get("/tasks")]).then(
      ([projectResponse, taskResponse]) => {
        setProjects(unwrap(projectResponse) || []);
        setTasks(unwrap(taskResponse) || []);
      }
    );
  }, []);

  const createTask = async (payload, resetForm) => {
    await apiClient.post("/tasks", payload);
    resetForm();
    fetchData();
  };

  const deleteTask = async (taskId) => {
    await apiClient.delete(`/tasks/${taskId}`);
    fetchData();
  };

  const changeStatus = async (task, status) => {
    await apiClient.put(`/tasks/${task._id}`, { status });
    fetchData();
  };

  const filteredTasks = useMemo(() => {
    if (!filterProject) return tasks;
    return tasks.filter((task) => task.projectId === filterProject);
  }, [tasks, filterProject]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <TaskForm projects={projects} onSubmit={createTask} />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-2">
          <h3 className="mb-2 text-lg font-semibold text-slate-800">Kanban Controls</h3>
          <p className="mb-3 text-sm text-slate-500">Filter board by project and move tasks between stages</p>
          <select
            className="w-full max-w-sm rounded-md border p-2"
            value={filterProject}
            onChange={(e) => setFilterProject(e.target.value)}
          >
            <option value="">All Projects</option>
            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {statuses.map((status) => (
          <section key={status} className="rounded-2xl border border-slate-200 bg-white p-4">
            <h3 className="mb-3 font-semibold text-slate-800">{status}</h3>
            <div className="space-y-2">
              {filteredTasks
                .filter((task) => task.status === status)
                .map((task) => (
                  <div key={task._id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <button className="w-full text-left" onClick={() => setSelectedTask(task)}>
                      <p className="font-medium text-slate-800">{task.title}</p>
                      <p className="text-sm text-slate-600">{task.assignedTo || "Unassigned"}</p>
                      <p className="text-xs text-slate-500">Priority: {task.priority}</p>
                    </button>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {statuses
                        .filter((option) => option !== status)
                        .map((option) => (
                          <button
                            key={option}
                            onClick={() => changeStatus(task, option)}
                            className="rounded-md border border-slate-300 px-2 py-1 text-xs hover:bg-white"
                          >
                            Move to {option}
                          </button>
                        ))}
                      <button
                        onClick={() => deleteTask(task._id)}
                        className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              {filteredTasks.filter((task) => task.status === status).length === 0 ? (
                <p className="text-sm text-gray-500">No tasks</p>
              ) : null}
            </div>
          </section>
        ))}
      </div>

      {selectedTask ? (
        <TaskDetailsModal task={selectedTask} onClose={() => setSelectedTask(null)} onRefresh={fetchData} />
      ) : null}
    </div>
  );
}

export default KanbanPage;
