export interface Patient {
  id: string
  name: string
  avatar: string
  risk: number
  delta7d: number
  flags: string[]
  condition: 'Diabetes' | 'Heart Failure' | 'Obesity'
  vitals: {
    heartRate: number[]
    bloodPressure: number[]
    weight: number[]
  }
  labs: {
    hba1c: number[]
    glucose: number[]
    cholesterol: number[]
  }
  adherence: number[]
  drivers: Array<{
    factor: string
    impact: 'positive' | 'negative'
    description: string
  }>
  recommendations: Array<{
    title: string
    description: string
    priority: 'high' | 'medium' | 'low'
  }>
}

const conditions: Patient['condition'][] = ['Diabetes', 'Heart Failure', 'Obesity']
const flags = [
  'Rapid weight gain',
  'Missed doses',
  'Rising HbA1c',
  'Tachycardia',
  'Hypertension',
  'Poor adherence',
  'Irregular visits',
  'Lab abnormalities'
]

const drivers = [
  { factor: 'Rising HbA1c', impact: 'negative' as const, description: 'HbA1c increased by 0.8% over last 3 months' },
  { factor: 'Missed doses', impact: 'negative' as const, description: 'Medication adherence dropped to 65%' },
  { factor: 'Tachycardia', impact: 'negative' as const, description: 'Resting heart rate consistently above 100 bpm' },
  { factor: 'Weight loss', impact: 'positive' as const, description: 'Lost 5 lbs over last month' },
  { factor: 'Regular exercise', impact: 'positive' as const, description: 'Increased activity levels by 30%' },
  { factor: 'Stable vitals', impact: 'positive' as const, description: 'Blood pressure within target range' }
]

const recommendations = [
  {
    title: 'Medication Review',
    description: 'Schedule appointment to review current medications and dosing',
    priority: 'high' as const
  },
  {
    title: 'Lifestyle Counseling',
    description: 'Refer to nutritionist for dietary guidance',
    priority: 'medium' as const
  },
  {
    title: 'Follow-up Labs',
    description: 'Order HbA1c and lipid panel in 3 months',
    priority: 'low' as const
  },
  {
    title: 'Care Coordination',
    description: 'Connect with endocrinologist for specialist input',
    priority: 'high' as const
  }
]

function generateVitalsData(): number[] {
  return Array.from({ length: 30 }, () => Math.floor(Math.random() * 40) + 60)
}

function generateLabsData(): number[] {
  return Array.from({ length: 12 }, () => Math.floor(Math.random() * 50) + 100)
}

function generateAdherenceData(): number[] {
  return Array.from({ length: 30 }, () => Math.floor(Math.random() * 40) + 60)
}

export const mockPatients: Patient[] = [
  {
    id: 'PT001',
    name: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    risk: 85,
    delta7d: -2.3,
    flags: ['Rising HbA1c', 'Missed doses'],
    condition: 'Diabetes',
    vitals: {
      heartRate: generateVitalsData(),
      bloodPressure: generateVitalsData(),
      weight: generateVitalsData()
    },
    labs: {
      hba1c: generateLabsData(),
      glucose: generateLabsData(),
      cholesterol: generateLabsData()
    },
    adherence: generateAdherenceData(),
    drivers: [drivers[0], drivers[1], drivers[2]],
    recommendations: [recommendations[0], recommendations[1]]
  },
  {
    id: 'PT002',
    name: 'Michael Chen',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    risk: 42,
    delta7d: 1.8,
    flags: ['Tachycardia'],
    condition: 'Heart Failure',
    vitals: {
      heartRate: generateVitalsData(),
      bloodPressure: generateVitalsData(),
      weight: generateVitalsData()
    },
    labs: {
      hba1c: generateLabsData(),
      glucose: generateLabsData(),
      cholesterol: generateLabsData()
    },
    adherence: generateAdherenceData(),
    drivers: [drivers[2], drivers[3], drivers[5]],
    recommendations: [recommendations[2], recommendations[3]]
  },
  {
    id: 'PT003',
    name: 'Emily Rodriguez',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    risk: 28,
    delta7d: -0.5,
    flags: ['Rapid weight gain'],
    condition: 'Obesity',
    vitals: {
      heartRate: generateVitalsData(),
      bloodPressure: generateVitalsData(),
      weight: generateVitalsData()
    },
    labs: {
      hba1c: generateLabsData(),
      glucose: generateLabsData(),
      cholesterol: generateLabsData()
    },
    adherence: generateAdherenceData(),
    drivers: [drivers[3], drivers[4], drivers[5]],
    recommendations: [recommendations[1], recommendations[2]]
  },
  {
    id: 'PT004',
    name: 'David Thompson',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    risk: 76,
    delta7d: 3.2,
    flags: ['Poor adherence', 'Lab abnormalities'],
    condition: 'Diabetes',
    vitals: {
      heartRate: generateVitalsData(),
      bloodPressure: generateVitalsData(),
      weight: generateVitalsData()
    },
    labs: {
      hba1c: generateLabsData(),
      glucose: generateLabsData(),
      cholesterol: generateLabsData()
    },
    adherence: generateAdherenceData(),
    drivers: [drivers[0], drivers[1], drivers[2]],
    recommendations: [recommendations[0], recommendations[3]]
  },
  {
    id: 'PT005',
    name: 'Lisa Wang',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    risk: 15,
    delta7d: -1.2,
    flags: [],
    condition: 'Heart Failure',
    vitals: {
      heartRate: generateVitalsData(),
      bloodPressure: generateVitalsData(),
      weight: generateVitalsData()
    },
    labs: {
      hba1c: generateLabsData(),
      glucose: generateLabsData(),
      cholesterol: generateLabsData()
    },
    adherence: generateAdherenceData(),
    drivers: [drivers[3], drivers[4], drivers[5]],
    recommendations: [recommendations[2]]
  }
]

export const globalInsights = {
  topDrivers: [
    { factor: 'Medication Adherence', impact: 45 },
    { factor: 'HbA1c Levels', impact: 38 },
    { factor: 'Blood Pressure', impact: 32 },
    { factor: 'Weight Changes', impact: 28 },
    { factor: 'Activity Levels', impact: 22 }
  ],
  riskDistribution: {
    high: 23,
    medium: 45,
    low: 32
  }
}