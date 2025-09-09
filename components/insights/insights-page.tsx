'use client'

import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Download, TrendingUp, Users, AlertTriangle } from 'lucide-react'
import { globalInsights } from '@/lib/mock-data'
import { ChartSkeleton } from '@/components/ui/shimmer-skeleton'

interface InsightsPageProps {
  loading: boolean
}

const COLORS = ['#ef4444', '#f59e0b', '#10b981']

export function InsightsPage({ loading }: InsightsPageProps) {
  const pieData = [
    { name: 'High Risk', value: globalInsights.riskDistribution.high, color: COLORS[0] },
    { name: 'Medium Risk', value: globalInsights.riskDistribution.medium, color: COLORS[1] },
    { name: 'Low Risk', value: globalInsights.riskDistribution.low, color: COLORS[2] }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">
          <div className="h-6 w-48 bg-slate-200/50 dark:bg-slate-800/50 rounded mb-4" />
          <ChartSkeleton />
        </div>
      </div>
    )
  }

  return (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Population Insights
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Understanding risk patterns across your patient cohort
          </p>
        </div>
        <motion.button
          className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Download className="h-4 w-4" />
          <span>Download PDF</span>
        </motion.button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Total Patients', value: '1,247', icon: Users, color: 'blue' },
          { title: 'High Risk', value: '287', icon: AlertTriangle, color: 'red' },
          { title: 'Avg Risk Score', value: '42%', icon: TrendingUp, color: 'green' }
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Risk Drivers */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Top Risk Drivers
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={globalInsights.topDrivers} layout="horizontal">
                <XAxis type="number" domain={[0, 50]} />
                <YAxis dataKey="factor" type="category" width={120} />
                <Bar dataKey="impact" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Risk Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            {pieData.map((entry) => (
              <div key={entry.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {entry.name}: {entry.value}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scrollytelling Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-8"
      >
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-6">
          Key Insights
        </h3>
        <div className="space-y-6">
          {[
            {
              title: "Medication Adherence is the Primary Driver",
              description: "45% of risk variance is explained by medication adherence patterns. Patients with <70% adherence show 3x higher risk scores.",
              stat: "45%"
            },
            {
              title: "HbA1c Trends Predict 90-Day Outcomes",
              description: "Rising HbA1c levels over 3 months correlate strongly with adverse events. Early intervention reduces risk by 28%.",
              stat: "28%"
            },
            {
              title: "Blood Pressure Variability Matters",
              description: "Patients with high BP variability (>15mmHg SD) have 2.1x higher risk despite controlled average readings.",
              stat: "2.1x"
            }
          ].map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              className="flex items-start space-x-4 p-4 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl"
            >
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">{insight.stat}</span>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  {insight.title}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {insight.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}