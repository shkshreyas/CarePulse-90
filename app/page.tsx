'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sidebar } from '@/components/layout/sidebar'
import { Topbar } from '@/components/layout/topbar'
import { PatientTable } from '@/components/dashboard/patient-table'
import { Filters } from '@/components/dashboard/filters'
import { PatientDrawer } from '@/components/dashboard/patient-drawer'
import { InsightsPage } from '@/components/insights/insights-page'
import { AICopilot } from '@/components/copilot/ai-copilot'
import { mockPatients, Patient } from '@/lib/mock-data'
import { delay } from '@/lib/utils'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [showCopilot, setShowCopilot] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  
  // Filter states
  const [riskThreshold, setRiskThreshold] = useState(0)
  const [selectedConditions, setSelectedConditions] = useState<string[]>([])
  const [dateRange, setDateRange] = useState(90)

  // Initial load
  useEffect(() => {
    const loadData = async () => {
      await delay(800)
      setLoading(false)
    }
    loadData()
  }, [])

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await delay(600)
    setIsRefreshing(false)
  }

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient)
  }

  const handleCloseDrawer = () => {
    setSelectedPatient(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 transition-colors duration-300">
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <div className="flex-1 flex flex-col">
          <Topbar 
            showCopilot={showCopilot}
            onToggleCopilot={() => setShowCopilot(!showCopilot)}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
          />
          
          <main className="flex-1 p-6 overflow-y-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Filters
                    riskThreshold={riskThreshold}
                    onRiskThresholdChange={setRiskThreshold}
                    selectedConditions={selectedConditions}
                    onConditionsChange={setSelectedConditions}
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                    onRefresh={handleRefresh}
                    isRefreshing={isRefreshing}
                  />
                  <PatientTable
                    patients={mockPatients}
                    loading={loading || isRefreshing}
                    onPatientSelect={handlePatientSelect}
                    riskThreshold={riskThreshold}
                    selectedConditions={selectedConditions}
                  />
                </motion.div>
              )}
              
              {activeTab === 'insights' && (
                <motion.div
                  key="insights"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <InsightsPage loading={loading} />
                </motion.div>
              )}
              
              {(activeTab === 'patients' || activeTab === 'actions' || activeTab === 'settings') && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-center h-96"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">
                        {activeTab.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                      {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Coming Soon
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400">
                      This section is under development
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      <PatientDrawer
        patient={selectedPatient}
        isOpen={!!selectedPatient}
        onClose={handleCloseDrawer}
      />

      <AICopilot
        isOpen={showCopilot}
        onClose={() => setShowCopilot(false)}
      />
    </div>
  );
}
