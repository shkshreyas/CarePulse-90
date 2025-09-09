'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Filter, Calendar, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FiltersProps {
  riskThreshold: number
  onRiskThresholdChange: (value: number) => void
  selectedConditions: string[]
  onConditionsChange: (conditions: string[]) => void
  dateRange: number
  onDateRangeChange: (days: number) => void
  onRefresh: () => void
  isRefreshing: boolean
}

const conditions = ['Diabetes', 'Heart Failure', 'Obesity']
const dateRanges = [
  { label: '30 days', value: 30 },
  { label: '90 days', value: 90 },
  { label: '180 days', value: 180 }
]

export function Filters({
  riskThreshold,
  onRiskThresholdChange,
  selectedConditions,
  onConditionsChange,
  dateRange,
  onDateRangeChange,
  onRefresh,
  isRefreshing
}: FiltersProps) {
  const toggleCondition = (condition: string) => {
    if (selectedConditions.includes(condition)) {
      onConditionsChange(selectedConditions.filter(c => c !== condition))
    } else {
      onConditionsChange([...selectedConditions, condition])
    }
  }

  return (
    <motion.div 
      className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-slate-600 dark:text-slate-400" />
          <h3 className="font-medium text-slate-900 dark:text-slate-100">Quick Filters</h3>
        </div>
        <motion.button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center space-x-2 px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors disabled:opacity-50"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RotateCcw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
          <span>Sync Now</span>
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Condition Filters */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Conditions
          </label>
          <div className="flex flex-wrap gap-2">
            {conditions.map((condition) => (
              <motion.button
                key={condition}
                onClick={() => toggleCondition(condition)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 border",
                  selectedConditions.includes(condition)
                    ? "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/25"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {condition}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Risk Threshold */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Risk Threshold: {riskThreshold}%
          </label>
          <div className="relative">
            <input
              type="range"
              min="0"
              max="100"
              value={riskThreshold}
              onChange={(e) => onRiskThresholdChange(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <div 
              className="absolute top-0 h-2 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-lg pointer-events-none"
              style={{ width: `${riskThreshold}%` }}
            />
          </div>
        </div>

        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            <Calendar className="inline h-4 w-4 mr-1" />
            Prediction Window
          </label>
          <div className="flex space-x-2">
            {dateRanges.map((range) => (
              <motion.button
                key={range.value}
                onClick={() => onDateRangeChange(range.value)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 border",
                  dateRange === range.value
                    ? "bg-purple-500 text-white border-purple-500 shadow-lg shadow-purple-500/25"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {range.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}