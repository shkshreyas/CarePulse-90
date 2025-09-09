'use client'

import { motion } from 'framer-motion'
import { Search, Bell, Bot, Share, Moon, Sun } from 'lucide-react'
import { useState } from 'react'

interface TopbarProps {
  showCopilot: boolean
  onToggleCopilot: () => void
  darkMode: boolean
  onToggleDarkMode: () => void
}

export function Topbar({ showCopilot, onToggleCopilot, darkMode, onToggleDarkMode }: TopbarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <motion.div 
      className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between px-6"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <div className="flex items-center space-x-4 flex-1">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search patients, conditions, or insights..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <motion.button
          onClick={onToggleDarkMode}
          className="p-2 rounded-lg bg-slate-100/50 dark:bg-slate-800/50 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.button>

        <motion.button
          className="p-2 rounded-lg bg-slate-100/50 dark:bg-slate-800/50 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell className="h-4 w-4" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
        </motion.button>

        <motion.button
          onClick={onToggleCopilot}
          className={`p-2 rounded-lg transition-all duration-200 ${
            showCopilot 
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' 
              : 'bg-slate-100/50 dark:bg-slate-800/50 hover:bg-slate-200/50 dark:hover:bg-slate-700/50'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bot className="h-4 w-4" />
        </motion.button>

        <motion.button
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium shadow-lg shadow-blue-500/25 flex items-center space-x-2"
          whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
          whileTap={{ scale: 0.98 }}
        >
          <Share className="h-4 w-4" />
          <span>Share Live Preview</span>
        </motion.button>
      </div>
    </motion.div>
  )
}