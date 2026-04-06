import { useEffect, useState } from "react";
import apiClient, { unwrap } from "../api/client";

function TaskDetailsModal({ task, onClose, onRefresh }) {
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [status, setStatus] = useState(task.status);
  const [priority, setPriority] = useState(task.priority);

  const fetchComments = async () => {
    const response = await apiClient.get(`/comments/${task._id}`);
    setComments(unwrap(response) || []);
  };

  useEffect(() => {
    apiClient.get(`/comments/${task._id}`).then((response) => {
      setComments(unwrap(response) || []);
    });
  }, [task._id]);

  const addComment = async (event) => {
    event.preventDefault();
    await apiClient.post("/comments", {
      taskId: task._id,
      authorName: authorName || "Anonymous",
      comment: commentInput,
    });
    setCommentInput("");
    fetchComments();
    onRefresh();
  };

  const saveTaskMeta = async () => {
    await apiClient.put(`/tasks/${task._id}`, { status, priority });
    onRefresh();
  };

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-800">{task.title}</h3>
            <p className="text-sm text-slate-600">{task.description || "No description"}</p>
          </div>
          <button onClick={onClose} className="rounded-md border px-3 py-1 text-sm">
            Close
          </button>
        </div>
        <div className="mb-3 grid grid-cols-2 gap-2 text-sm text-slate-700">
          <p>Current Status: {task.status}</p>
          <p>Current Priority: {task.priority}</p>
          <p>Assigned: {task.assignedTo || "Unassigned"}</p>
          <p>Deadline: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "N/A"}</p>
        </div>
        <div className="mb-4 rounded-xl bg-slate-50 p-3">
          <h4 className="mb-2 font-semibold text-slate-800">Quick Update</h4>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            <select className="rounded-md border p-2" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
            <select className="rounded-md border p-2" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <button onClick={saveTaskMeta} className="rounded-md bg-indigo-600 px-4 py-2 text-white">
              Save
            </button>
          </div>
        </div>

        <form onSubmit={addComment} className="mb-4 space-y-2">
          <h4 className="font-semibold text-slate-800">Comments</h4>
          <input
            className="w-full rounded-md border p-2"
            placeholder="Your name"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
          />
          <textarea
            className="w-full rounded-md border p-2"
            placeholder="Write a comment"
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            required
          />
          <button className="rounded-md bg-indigo-600 px-4 py-2 text-white" type="submit">
            Add Comment
          </button>
        </form>

        <div className="space-y-2">
          {comments.length === 0 ? (
            <p className="text-sm text-gray-500">No comments yet.</p>
          ) : (
            comments.map((comment) => (
              <div key={comment._id} className="rounded-md border bg-gray-50 p-3">
                <p className="text-sm font-semibold">{comment.authorName}</p>
                <p className="text-sm text-gray-700">{comment.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskDetailsModal;
