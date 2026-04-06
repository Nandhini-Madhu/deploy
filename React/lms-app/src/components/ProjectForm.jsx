import { useState } from "react";

const initialState = { title: "", description: "", createdBy: "" };

function ProjectForm({ onSubmit, initialValues, submitLabel = "Save Project", onCancel }) {
  const [form, setForm] = useState(initialValues || initialState);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form, () => setForm(initialValues || initialState));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border bg-white p-4">
      <h3 className="text-lg font-semibold text-gray-800">
        {initialValues ? "Edit Project" : "Create Project"}
      </h3>
      <input
        className="w-full rounded-md border p-2"
        placeholder="Project title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <textarea
        className="w-full rounded-md border p-2"
        placeholder="Project description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <input
        className="w-full rounded-md border p-2"
        placeholder="Created by (name)"
        value={form.createdBy}
        onChange={(e) => setForm({ ...form, createdBy: e.target.value })}
      />
      <div className="flex gap-2">
        <button className="rounded-md bg-indigo-600 px-4 py-2 text-white" type="submit">
          {submitLabel}
        </button>
        {onCancel ? (
          <button
            className="rounded-md border border-gray-300 px-4 py-2 text-gray-700"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default ProjectForm;
