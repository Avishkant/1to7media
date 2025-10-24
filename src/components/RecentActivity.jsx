import React from "react";

const sample = [
  { id: 1, title: "Applied to Campaign XYZ", time: "2 hours ago" },
  { id: 2, title: "Profile updated", time: "1 day ago" },
  { id: 3, title: "New campaign posted: ACME", time: "3 days ago" },
];

export default function RecentActivity() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
      <h3 className="font-semibold mb-4">Recent Activity</h3>
      <ul className="space-y-3">
        {sample.map((s) => (
          <li key={s.id} className="flex items-start gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-orange-400 mt-2" />
            <div>
              <div className="text-sm font-medium">{s.title}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {s.time}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
