import React from "react";
import { motion } from "framer-motion";

const actions = [
  { id: 1, label: "Browse Campaigns", color: "bg-blue-500" },
  { id: 2, label: "My Applications", color: "bg-green-500" },
  { id: 3, label: "View Campaigns", color: "bg-amber-500" },
  { id: 4, label: "WhatsApp Support", color: "bg-emerald-500" },
];

export default function QuickActions() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
      <h3 className="font-semibold mb-4">Quick Actions</h3>
      <div className="flex flex-wrap gap-3">
        {actions.map((a) => (
          <motion.button
            key={a.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`text-white px-4 py-2 rounded-md ${a.color}`}
          >
            {a.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
