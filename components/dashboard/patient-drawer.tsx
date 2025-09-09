'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Activity, TrendingUp, CheckCircle, Plus } from 'lucide-react'
import { useState } from 'react'
import { Patient } from '@/lib/mock-data'
import { cn, formatPercentage, getRiskColor, getRiskLabel } from '@/lib/utils'
import { Sparkline } from '@/components/ui/sparkline'

interface PatientDrawerProps {
  patient: Patient | null
  isOpen: boolean
  onClose: () => void
}

export function PatientDrawer({ patient, isOpen, onClose }: PatientDrawerProps) {
  const [activeTab, setActiveTab] = useState<'vitals' | 'labs' | 'adherence'>('vitals')
  const [addedActions, setAddedActions] = useState<string[]>([])

  const handleAddToPlan = (recommendation: string) => {
    setAddedActions([...addedActions, recommendation])
    // Show success toast (simplified)
    setTimeout(() => {
      setAddedActions(prev => prev.filter(action => action !== recommendation))
    }, 3000)
  }

  if (!patient) return null

  const tabs = [
    { id: 'vitals' as const, label: 'Vitals', data: patient.vitals.heartRate },
    { id: 'labs' as const, label: 'Labs', data: patient.labs.hba1c },
    { id: 'adherence' as const, label: 'Adherence', data: patient.adherence }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-96 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-l border-slate-200/50 dark:border-slate-700/50 z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img 
                    src={patient.avatar} 
                    alt={patient.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                      {patient.name}
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{patient.id}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex items-center space-x-4">
                <span className={cn(
                  "px-3 py-1 rounded-full text-sm font-medium border",
                  getRiskColor(patient.risk)
                )}>
                  {getRiskLabel(patient.risk)}
                </span>
                <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {formatPercentage(patient.risk)}
                </span>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">Stability Pulse</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Trends Card */}
              <div className="bg-slate-50/50 dark:bg-slate-800/50 rounded-xl p-4">
                <h3 className="font-medium text-slate-900 dark:text-slate-100 mb-3 flex items-center">
                  <Activity className="h-4 w-4 mr-2" />
                  Trends (Last 180 days)
                </h3>
                
                <div className="flex space-x-1 mb-4">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                        activeTab === tab.id
                          ? "bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="h-32 flex items-center justify-center">
                  <Sparkline 
                    data={tabs.find(tab => tab.id === activeTab)?.data || []} 
                    className="w-full h-full"
                    color="#3b82f6"
                  />
                </div>
              </div>

              {/* Drivers Card */}
              <div className="bg-slate-50/50 dark:bg-slate-800/50 rounded-xl p-4">
                <h3 className="font-medium text-slate-900 dark:text-slate-100 mb-3 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Risk Drivers
                </h3>
                
                <div className="space-y-2">
                  {patient.drivers.map((driver, index) => (
                    <motion.div
                      key={driver.factor}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.1 }}
                      className={cn(
                        "p-3 rounded-lg border flex items-center justify-between",
                        driver.impact === 'negative' 
                          ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                          : "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                      )}
                    >
                      <div>
                        <div className={cn(
                          "font-medium text-sm",
                          driver.impact === 'negative' 
                            ? "text-red-700 dark:text-red-300"
                            : "text-green-700 dark:text-green-300"
                        )}>
                          {driver.factor}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {driver.description}
                        </div>
                      </div>
                      <TrendingUp className={cn(
                        "h-4 w-4",
                        driver.impact === 'negative' 
                          ? "text-red-500 rotate-180"
                          : "text-green-500"
                      )} />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Next Best Actions Card */}
              <div className="bg-slate-50/50 dark:bg-slate-800/50 rounded-xl p-4">
                <h3 className="font-medium text-slate-900 dark:text-slate-100 mb-3 flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Next Best Actions
                </h3>
                
                <div className="space-y-3">
                  {patient.recommendations.map((rec, index) => (
                    <motion.div
                      key={rec.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.1 }}
                      className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-sm text-slate-900 dark:text-slate-100">
                              {rec.title}
                            </h4>
                            <span className={cn(
                              "px-2 py-0.5 rounded text-xs font-medium",
                              rec.priority === 'high' 
                                ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                                : rec.priority === 'medium'
                                ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                                : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                            )}>
                              {rec.priority}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {rec.description}
                          </p>
                        </div>
                        <motion.button
                          onClick={() => handleAddToPlan(rec.title)}
                          disabled={addedActions.includes(rec.title)}
                          className={cn(
                            "ml-3 px-2 py-1 rounded text-xs font-medium transition-all duration-200 flex items-center space-x-1",
                            addedActions.includes(rec.title)
                              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                              : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50"
                          )}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {addedActions.includes(rec.title) ? (
                            <>
                              <CheckCircle className="h-3 w-3" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3" />
                              <span>Add to Plan</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}