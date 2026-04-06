import { useState } from "react";

const taskInitial = {
  title: "",
  description: "",
  assignedTo: "",
  status: "To Do",
  priority: "Medium",
  deadline: "",
};

function TaskForm({ projects, onSubmit }) {
  const [form, setForm] = useState({ ...taskInitial, projectId: projects[0]?._id || "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form, () => setForm({ ...taskInitial, projectId: projects[0]?._id || "" }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 rounded-lg border bg-white p-4">
      <h3 className="text-lg font-semibold text-gray-800">Create Task</h3>
      <select
        className="w-full rounded-md border p-2"
        value={form.projectId}
        onChange={(e) => setForm({ ...form, projectId: e.target.value })}
        required
      >
        <option value="">Select Project</option>
        {projects.map((project) => (
          <option key={project._id} value={project._id}>
            {project.title}
          </option>
        ))}
      </select>
      <input
        className="w-full rounded-md border p-2"
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <textarea
        className="w-full rounded-md border p-2"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <input
        className="w-full rounded-md border p-2"
        placeholder="Assign to"
        value={form.assignedTo}
        onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
      />
      <div className="grid grid-cols-3 gap-2">
        <select
          className="rounded-md border p-2"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
        <select
          className="rounded-md border p-2"
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input
          type="date"
          className="rounded-md border p-2"
          value={form.deadline}
          onChange={(e) => setForm({ ...form, deadline: e.target.value })}
        />
      </div>
      <button className="rounded-md bg-indigo-600 px-4 py-2 text-white" type="submit">
        Save Task
      </button>
    </form>
  );
}

export default TaskForm;
