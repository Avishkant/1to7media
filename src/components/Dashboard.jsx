import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Megaphone, CheckCircle, Clock, FileText,
  Zap, Search, User, RefreshCcw, LogOut, Briefcase, 
  Settings, Home, TrendingUp, ThumbsUp, Calendar
} from 'lucide-react';

// --- CONFIGURATION DATA ---

// Map string colors to Tailwind classes
const COLOR_MAP = {
  blue: { bg: 'bg-blue-600', text: 'text-blue-600', icon: Megaphone, shadow: 'shadow-blue-500/50', gradient: 'from-blue-500 to-blue-700' },
  orange: { bg: 'bg-orange-500', text: 'text-orange-500', icon: Clock, shadow: 'shadow-orange-500/50', gradient: 'from-orange-400 to-orange-600' },
  green: { bg: 'bg-green-600', text: 'text-green-600', icon: CheckCircle, shadow: 'shadow-green-500/50', gradient: 'from-green-500 to-green-700' },
  red: { bg: 'bg-red-500', text: 'text-red-500', icon: FileText, shadow: 'shadow-red-500/50', gradient: 'from-red-500 to-red-700' },
};

const STAT_DATA = [
  { id: 1, title: "Total Campaigns", value: 124, color: "blue" },
  { id: 2, title: "Pending Campaigns", value: 12, color: "orange" },
  { id: 3, title: "Approved Campaigns", value: 85, color: "green" },
  { id: 4, title: "My Applications", value: 27, color: "red" },
];

const NAV_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard, current: true, section: 'MAIN' },
  { name: 'Browse Campaigns', icon: Search, current: false, section: 'MAIN' },
  { name: 'My Applications', icon: Briefcase, current: false, section: 'MAIN' },
  { name: 'My Campaigns', icon: Megaphone, current: false, section: 'MAIN' },
  { name: 'Profile', icon: User, current: false, section: 'ACCOUNT' },
  { name: 'Settings', icon: Settings, current: false, section: 'ACCOUNT' },
];

const ACTIVITY_LOG = [
  { id: 1, action: "Campaign 'Tech Expo' approved.", time: "10 minutes ago", icon: ThumbsUp, color: 'text-green-500' },
  { id: 2, action: "Applied to 'Summer Fashion' campaign.", time: "3 hours ago", icon: FileText, color: 'text-blue-500' },
  { id: 3, action: "Profile updated with new bio.", time: "Yesterday", icon: User, color: 'text-purple-500' },
  { id: 4, action: "Received 5 new leads from 'Fitness Boost'.", time: "2 days ago", icon: TrendingUp, color: 'text-orange-500' },
  { id: 5, action: "Scheduled post for 'Brand X' campaign.", time: "3 days ago", icon: Calendar, color: 'text-red-500' },
];

// --- FRAMER MOTION VARIANTS ---

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

// --- COMPONENTS ---

/**
 * Renders a single statistic card with animation and custom styling.
 */
const StatCard = ({ title, value, color }) => {
  const { bg, text, icon: Icon, shadow, gradient } = COLOR_MAP[color];

  return (
    <motion.div
      className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 border border-gray-100 dark:border-gray-700"
      variants={itemVariants}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <motion.div 
            className={`text-5xl font-extrabold ${text}`}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
          >
            {value}
          </motion.div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">{title}</p>
        </div>
        <div className={`relative w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-br ${gradient} text-white shadow-lg ${shadow}`}>
          <Icon size={28} strokeWidth={2.5} />
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Renders the fixed sidebar navigation.
 */
const Sidebar = () => {
  const mainItems = NAV_ITEMS.filter(item => item.section === 'MAIN');
  const accountItems = NAV_ITEMS.filter(item => item.section === 'ACCOUNT');

  return (
    <div className="hidden lg:flex flex-col w-64 bg-gray-900 text-white min-h-screen sticky top-0">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-gray-800 flex items-center space-x-3 bg-blue-700/80">
        <Home className="text-white" size={24} />
        <h1 className="text-xl font-bold">IT07MEDIA</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-6">
        <div>
          <h3 className="text-xs font-semibold uppercase text-gray-400 mb-3">MAIN</h3>
          <ul className="space-y-1">
            {mainItems.map((item) => (
              <li key={item.name}>
                <a
                  href="#"
                  className={`flex items-center p-3 rounded-xl transition-colors duration-200 ${
                    item.current
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h3 className="text-xs font-semibold uppercase text-gray-400 mb-3">ACCOUNT</h3>
          <ul className="space-y-1">
            {accountItems.map((item) => (
              <li key={item.name}>
                <a
                  href="#"
                  className="flex items-center p-3 rounded-xl text-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Logout */}
      <div className="p-6 border-t border-gray-800">
        <button className="flex items-center justify-center w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg shadow-red-500/30">
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </button>
      </div>
    </div>
  );
};

/**
 * Renders the top bar with greeting, refresh button, and user avatar.
 */
const Topbar = ({ onRefresh }) => {
  return (
    // Applied horizontal padding (px-4 sm:px-6) and internal vertical padding (py-4) here.
    // This ensures the sticky header is flush with the top while maintaining internal spacing.
    <div className="flex justify-between items-center px-4 sm:px-6 py-4 sticky top-0 z-10 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="flex flex-col">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Dashboard</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Welcome back! Here's your campaign overview.
        </p>
      </div>
      
      <div className="flex items-center space-x-4">
        <motion.button
          onClick={onRefresh}
          className="flex items-center p-3 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-md shadow-green-500/40 transition-all duration-300 transform hover:scale-[1.02]"
          whileTap={{ scale: 0.95 }}
        >
          <RefreshCcw className="w-4 h-4 mr-2" />
          Refresh
        </motion.button>
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg border-2 border-white dark:border-gray-900 shadow-lg">
          A
        </div>
      </div>
    </div>
  );
};

/**
 * Renders the Quick Actions panel with interactive buttons.
 */
const QuickActions = () => {
  const actionButtons = [
    { label: 'Browse Campaigns', icon: Search, color: 'bg-blue-600', hover: 'hover:bg-blue-700' },
    { label: 'My Applications', icon: FileText, color: 'bg-green-600', hover: 'hover:bg-green-700' },
    { label: 'View Campaigns', icon: Megaphone, color: 'bg-orange-500', hover: 'hover:bg-orange-600' },
    { label: 'Support', icon: User, color: 'bg-purple-600', hover: 'hover:bg-purple-700' },
  ];

  return (
    <motion.div 
      className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="font-bold text-xl mb-4 flex items-center text-gray-800 dark:text-white">
        <Zap className="w-5 h-5 mr-2 text-yellow-500" />
        Quick Actions
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actionButtons.map((action, index) => (
          <motion.button
            key={index}
            className={`flex items-center justify-center p-4 text-sm font-semibold text-white rounded-xl transition-all duration-300 ${action.color} ${action.hover} shadow-md`}
            whileHover={{ scale: 1.05, boxShadow: '0 8px 15px rgba(0,0,0,0.2)' }}
            whileTap={{ scale: 0.95 }}
          >
            <action.icon className="w-5 h-5 mr-1 sm:mr-2" />
            {action.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

/**
 * Renders the Recent Activity panel.
 */
const RecentActivity = () => {
  return (
    <motion.div 
      className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h3 className="font-bold text-xl mb-4 text-gray-800 dark:text-white">
        Recent Activity
      </h3>
      <ul className="divide-y divide-gray-200 dark:divide-gray-700">
        {ACTIVITY_LOG.map((activity, index) => (
          <motion.li 
            key={activity.id} 
            className="flex items-center py-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
          >
            <activity.icon className={`w-5 h-5 mr-3 ${activity.color}`} />
            <div className="flex-1">
              <p className="text-gray-800 dark:text-gray-200">{activity.action}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{activity.time}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

// --- MAIN APPLICATION ---

export default function App() {
  // Use state to hold the data, enabling a dynamic refresh
  const [data, setData] = useState(STAT_DATA);
  const [refreshKey, setRefreshKey] = useState(0);

  // Function to simulate refreshing data (and trigger StatCard animation)
  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1); // Increment key to force re-render/re-animation of StatCards
    // In a real app, this would fetch new data:
    // fetchNewData().then(newData => setData(newData));
  };

  return (
    // Outer container ensures full width and height
    // Added 'p-0 m-0' to aggressively eliminate any default margin or padding
    <div className="flex w-full min-h-screen p-0 m-0 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans overflow-x-hidden">
      
      {/* 1. Sidebar */}
      <Sidebar />
      
      {/* 2. Main Content Area - fills remaining width */}
      <div className="flex-1 overflow-y-auto">
        
        {/* Topbar/Header - now starts immediately at the top */}
        <Topbar onRefresh={handleRefresh} />

        {/* Statistic Cards Section */}
        <motion.div
          // Added horizontal padding (px-4 sm:px-6) and vertical margin (mt-6/mb-8)
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 mt-6 px-4 sm:px-6"
          key={refreshKey} // Key change forces StatCards to re-animate on refresh
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {data.map((s) => (
            <StatCard
              key={s.id}
              title={s.title}
              value={s.value}
              color={s.color}
            />
          ))}
        </motion.div>

        {/* Lower Panels Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-4 sm:px-6 pb-6">
          
          {/* Left Panel: Quick Actions & Recent Activity (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            <QuickActions />
            <RecentActivity />
          </div>
          
          {/* Right Panel: Summary/Notifications (1/3 width) */}
          <div className="space-y-6">
            <motion.div 
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="font-bold text-xl mb-4 text-gray-800 dark:text-white">
                Notifications
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                You have 2 new unread messages from campaign managers.
              </p>
              <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 text-sm font-semibold transition-colors">
                View All Notifications →
              </button>
            </motion.div>
            
            {/* Another Summary Panel (from original code) */}
            <motion.div 
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h3 className="font-bold text-xl mb-2 text-gray-800 dark:text-white">
                Performance Tip
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Ensure your profile video is updated for a 20% higher chance of campaign selection!
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
