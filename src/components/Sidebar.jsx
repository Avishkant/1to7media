import React from "react";
import {
  HomeIcon,
  ClipboardDocumentListIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white dark:bg-gray-800 border-r dark:border-gray-700 min-h-screen p-6 hidden md:block">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-orange-400 flex items-center justify-center text-white font-bold">
          1T
        </div>
        <div>
          <div className="font-bold text-lg">1TO7MEDIA</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Influencer Dashboard
          </div>
        </div>
      </div>

      <nav className="space-y-1">
        <a className="flex items-center gap-3 p-3 rounded-lg bg-indigo-50 dark:bg-gray-700 text-indigo-600 font-medium">
          <HomeIcon className="w-5 h-5" /> <span>Dashboard</span>
        </a>
        <a className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
          <ClipboardDocumentListIcon className="w-5 h-5 text-gray-500" />
          <span>Browse Campaigns</span>
        </a>
        <a className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
          <ClipboardDocumentListIcon className="w-5 h-5 text-gray-500" />
          <span>My Applications</span>
        </a>
        <a className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
          <UserIcon className="w-5 h-5 text-gray-500" /> <span>Profile</span>
        </a>
      </nav>

      <div className="mt-auto pt-6">
        <button className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md border border-orange-400 text-orange-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 17l5-5-5-5"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 12H3"
            />
          </svg>
          Logout
        </button>
      </div>
    </aside>
  );
}
