import React from "react";
import { ArrowPathIcon } from "@heroicons/react/24/outline";

export default function Topbar({ onRefresh }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div />
      <div className="flex items-center gap-4">
        <button
          onClick={onRefresh}
          className="bg-green-500 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:brightness-95"
        >
          <ArrowPathIcon className="w-4 h-4" /> Refresh
        </button>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center text-white">
          A
        </div>
      </div>
    </div>
  );
}
