import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`
}

export function formatDelta(value: number): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(1)}%`
}

export function getRiskColor(risk: number): string {
  if (risk >= 70) return 'bg-red-500/20 text-red-700 border-red-200'
  if (risk >= 40) return 'bg-yellow-500/20 text-yellow-700 border-yellow-200'
  return 'bg-green-500/20 text-green-700 border-green-200'
}

export function getRiskLabel(risk: number): string {
  if (risk >= 70) return 'High'
  if (risk >= 40) return 'Medium'
  return 'Low'
}

export function generateSparklineData(patientId: string): number[] {
  const seed = patientId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const data = []
  let value = 30 + (seed % 40)
  
  for (let i = 0; i < 30; i++) {
    value += (Math.sin(seed + i) * 5) + (Math.random() - 0.5) * 3
    value = Math.max(0, Math.min(100, value))
    data.push(value)
  }
  
  return data
}

export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}