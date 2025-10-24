import React from "react";
import { motion } from "framer-motion";

const colorMap = {
  blue: "from-indigo-500 to-blue-400",
  orange: "from-orange-400 to-amber-400",
  green: "from-emerald-400 to-green-500",
  red: "from-rose-400 to-red-500",
};

export default function StatCard({ title, value, color = "blue" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-white dark:bg-gray-800 rounded-lg p-5 shadow-sm flex items-center gap-4"
    >
      <div
        className={`w-14 h-14 rounded-lg bg-gradient-to-br ${
          colorMap[color] || colorMap.blue
        } flex items-center justify-center text-white`}
      ></div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400">{title}</div>
      </div>
    </motion.div>
  );
}
