import { useEffect, useState } from "react";
import apiClient, { unwrap } from "../api/client";

function DashboardPage() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    apiClient.get("/dashboard/summary").then((response) => {
      setSummary(unwrap(response));
    });
  }, []);

  if (!summary) {
    return <p className="rounded-md bg-white p-4">Loading dashboard...</p>;
  }

  const cards = [
    { label: "Total Projects", value: summary.totalProjects, tone: "text-indigo-700 bg-indigo-50" },
    { label: "Total Tasks", value: summary.totalTasks, tone: "text-slate-800 bg-slate-100" },
    { label: "Due This Week", value: summary.deadlines?.dueSoon || 0, tone: "text-amber-700 bg-amber-50" },
    { label: "Overdue", value: summary.deadlines?.overdue || 0, tone: "text-rose-700 bg-rose-50" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
        <p className="text-sm text-slate-500">Live project health, progress, and work activity</p>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className={`rounded-2xl border border-slate-200 p-5 ${card.tone}`}>
            <p className="text-sm">{card.label}</p>
            <p className="text-3xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <h3 className="text-lg font-semibold text-slate-800">Project Progress</h3>
          <div className="space-y-3">
            {summary.projectProgress.map((project) => (
              <div key={project._id || project.title}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{project.title}</span>
                  <span className="text-slate-500">{project.progress}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200">
                  <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${project.progress}%` }} />
                </div>
              </div>
            ))}
            {summary.projectProgress.length === 0 ? (
              <p className="text-sm text-slate-500">No projects yet. Create one from Projects page.</p>
            ) : null}
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-semibold text-slate-800">Task Distribution</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
              <span>To Do</span>
              <strong>{summary.statusSummary["To Do"]}</strong>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
              <span>In Progress</span>
              <strong>{summary.statusSummary["In Progress"]}</strong>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
              <span>Done</span>
              <strong>{summary.statusSummary.Done}</strong>
            </div>
            <div className="mt-4 border-t pt-4" />
            <div className="flex items-center justify-between rounded-lg bg-rose-50 px-3 py-2">
              <span>High Priority</span>
              <strong>{summary.prioritySummary?.High || 0}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 text-lg font-semibold text-slate-800">Recent Task Activity</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="py-2">Task</th>
                <th className="py-2">Project</th>
                <th className="py-2">Status</th>
                <th className="py-2">Priority</th>
                <th className="py-2">Assignee</th>
              </tr>
            </thead>
            <tbody>
              {(summary.recentActivity || []).map((item) => (
                <tr key={item._id} className="border-b border-slate-100">
                  <td className="py-2 font-medium text-slate-700">{item.title}</td>
                  <td className="py-2 text-slate-600">{item.projectTitle}</td>
                  <td className="py-2 text-slate-600">{item.status}</td>
                  <td className="py-2 text-slate-600">{item.priority}</td>
                  <td className="py-2 text-slate-600">{item.assignedTo || "Unassigned"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
