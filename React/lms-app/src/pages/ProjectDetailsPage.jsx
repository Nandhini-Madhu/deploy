import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import apiClient from "../api/client";
import TaskDetailsModal from "../components/TaskDetailsModal";

function ProjectDetailsPage() {
  const { projectId } = useParams();
  const [projectData, setProjectData] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchData = async () => {
    const [projectResponse, taskResponse] = await Promise.all([
      apiClient.get(`/projects/${projectId}`),
      apiClient.get(`/tasks?projectId=${projectId}`),
    ]);
    setProjectData(projectResponse.data.data);
    setTasks(taskResponse.data.data || []);
  };

  useEffect(() => {
    Promise.all([
      apiClient.get(`/projects/${projectId}`),
      apiClient.get(`/tasks?projectId=${projectId}`),
    ]).then(([projectResponse, taskResponse]) => {
      setProjectData(projectResponse.data.data);
      setTasks(taskResponse.data.data || []);
    });
  }, [projectId]);

  if (!projectData) {
    return <p className="rounded-md bg-white p-4">Loading project details...</p>;
  }

  const { project, summary } = projectData;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-white p-4">
        <h2 className="text-2xl font-bold text-gray-800">{project.title}</h2>
        <p className="mb-3 text-gray-600">{project.description || "No description"}</p>
        <div className="mb-1 flex justify-between text-sm">
          <span>Progress</span>
          <span>{summary.progress}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-gray-200">
          <div className="h-2 rounded-full bg-green-500" style={{ width: `${summary.progress}%` }} />
        </div>
        <p className="mt-2 text-sm text-gray-600">
          Total tasks: {summary.totalTasks} | To Do: {summary.todo} | In Progress: {summary.inProgress} | Done:{" "}
          {summary.done}
        </p>
      </div>

      <div className="rounded-lg border bg-white p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-800">Tasks in this project</h3>
        {tasks.length === 0 ? (
          <p className="text-sm text-gray-500">No tasks found for this project.</p>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => (
              <button
                key={task._id}
                onClick={() => setSelectedTask(task)}
                className="w-full rounded-md border p-3 text-left hover:bg-gray-50"
              >
                <div className="flex justify-between">
                  <p className="font-semibold">{task.title}</p>
                  <p className="text-sm text-gray-500">{task.status}</p>
                </div>
                <p className="text-sm text-gray-600">{task.assignedTo || "Unassigned"}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedTask ? (
        <TaskDetailsModal task={selectedTask} onClose={() => setSelectedTask(null)} onRefresh={fetchData} />
      ) : null}
    </div>
  );
}

export default ProjectDetailsPage;
