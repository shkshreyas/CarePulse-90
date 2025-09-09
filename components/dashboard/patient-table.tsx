'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'
import { ChevronDown, ChevronUp, TrendingUp, TrendingDown, Eye } from 'lucide-react'
import { Patient } from '@/lib/mock-data'
import { cn, formatPercentage, formatDelta, getRiskColor, getRiskLabel } from '@/lib/utils'
import { Sparkline } from '@/components/ui/sparkline'
import { TableRowSkeleton } from '@/components/ui/shimmer-skeleton'

interface PatientTableProps {
  patients: Patient[]
  loading: boolean
  onPatientSelect: (patient: Patient) => void
  riskThreshold: number
  selectedConditions: string[]
}

export function PatientTable({ 
  patients, 
  loading, 
  onPatientSelect, 
  riskThreshold,
  selectedConditions 
}: PatientTableProps) {
  const [expandedRow, setExpandedRow] = useState<string | null>(null)
  const [sortField, setSortField] = useState<'risk' | 'delta7d' | 'name'>('risk')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

  const filteredAndSortedPatients = useMemo(() => {
    let filtered = patients.filter(patient => {
      const meetsRiskThreshold = patient.risk >= riskThreshold
      const meetsConditionFilter = selectedConditions.length === 0 || 
        selectedConditions.includes(patient.condition)
      return meetsRiskThreshold && meetsConditionFilter
    })

    return filtered.sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      switch (sortField) {
        case 'name':
          aValue = a.name
          bValue = b.name
          break
        case 'delta7d':
          aValue = a.delta7d
          bValue = b.delta7d
          break
        default:
          aValue = a.risk
          bValue = b.risk
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue)
      }

      return sortDirection === 'asc' 
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number)
    })
  }, [patients, riskThreshold, selectedConditions, sortField, sortDirection])

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const toggleExpanded = (patientId: string) => {
    setExpandedRow(expandedRow === patientId ? null : patientId)
  }

  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <h2 className="text-xl font-semibold">Cohort Risk Board</h2>
        </div>
        <div className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
          {Array.from({ length: 5 }).map((_, i) => (
            <TableRowSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <motion.div 
      className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
        <h2 className="text-xl font-semibold">Cohort Risk Board</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {filteredAndSortedPatients.length} patients meeting criteria
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50/50 dark:bg-slate-800/50">
            <tr>
              <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-300">
                <button 
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 hover:text-slate-900 dark:hover:text-slate-100"
                >
                  <span>Patient</span>
                  {sortField === 'name' && (
                    sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </th>
              <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-300">
                <button 
                  onClick={() => handleSort('risk')}
                  className="flex items-center space-x-1 hover:text-slate-900 dark:hover:text-slate-100"
                >
                  <span>90-day Risk</span>
                  {sortField === 'risk' && (
                    sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </th>
              <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-300">
                <button 
                  onClick={() => handleSort('delta7d')}
                  className="flex items-center space-x-1 hover:text-slate-900 dark:hover:text-slate-100"
                >
                  <span>Δ7d</span>
                  {sortField === 'delta7d' && (
                    sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </th>
              <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-300">Mini-Trend</th>
              <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-300">Flags</th>
              <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
            <AnimatePresence>
              {filteredAndSortedPatients.map((patient, index) => (
                <motion.tr
                  key={patient.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={patient.avatar} 
                        alt={patient.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">{patient.name}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">{patient.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-sm font-medium border",
                        getRiskColor(patient.risk)
                      )}>
                        {getRiskLabel(patient.risk)}
                      </span>
                      <span className="text-lg font-bold text-slate-900 dark:text-slate-100">
                        {formatPercentage(patient.risk)}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className={cn(
                      "flex items-center space-x-1 text-sm font-medium",
                      patient.delta7d >= 0 ? "text-red-600" : "text-green-600"
                    )}>
                      {patient.delta7d >= 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span>{formatDelta(patient.delta7d)}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <Sparkline 
                      data={patient.vitals.heartRate} 
                      color={patient.risk >= 70 ? '#ef4444' : patient.risk >= 40 ? '#f59e0b' : '#10b981'}
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {patient.flags.slice(0, 2).map((flag) => (
                        <span 
                          key={flag}
                          className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs rounded-md"
                        >
                          {flag}
                        </span>
                      ))}
                      {patient.flags.length > 2 && (
                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-md">
                          +{patient.flags.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <motion.button
                        onClick={() => toggleExpanded(patient.id)}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm rounded-md hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {expandedRow === patient.id ? 'Hide' : 'Explain'}
                      </motion.button>
                      <motion.button
                        onClick={() => onPatientSelect(patient)}
                        className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm rounded-md hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors flex items-center space-x-1"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Eye className="h-3 w-3" />
                        <span>Review</span>
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {expandedRow && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-slate-200/50 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 overflow-hidden"
          >
            {(() => {
              const patient = filteredAndSortedPatients.find(p => p.id === expandedRow)
              if (!patient) return null

              return (
                <div className="p-6">
                  <h4 className="font-medium text-slate-900 dark:text-slate-100 mb-3">
                    Top Risk Drivers for {patient.name}
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {patient.drivers.map((driver, index) => (
                      <motion.div
                        key={driver.factor}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: index * 0.1 }}
                        className={cn(
                          "px-4 py-2 rounded-lg border flex items-center space-x-2",
                          driver.impact === 'negative' 
                            ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300"
                            : "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300"
                        )}
                        title={driver.description}
                      >
                        {driver.impact === 'negative' ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingDown className="h-4 w-4" />
                        )}
                        <span className="font-medium">{driver.factor}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}