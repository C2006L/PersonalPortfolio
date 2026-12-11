export type WorkoutType = 'E' | 'M' | 'T' | 'I' | 'R' | 'L' | 'REST'
export type WorkoutSource = 'GARMIN' | 'HUAWEI' | 'MANUAL' | 'SUMMARY' | 'UNVERIFIED'

export interface WeekDates {
  startDate: string
  endDate: string
}

export interface PlannedWorkout {
  id: string
  date: string
  title: string
}

export interface WorkoutSegment {
  distance?: number | null
  duration?: number | null
  pace?: string
  recovery?: string
}

export interface ActualWorkout {
  id: string
  date: string
  title: string
  distance?: number | null
  duration?: number | null
  averagePace?: string
  averageHeartRate?: number | null
  segments?: WorkoutSegment[]
  notes?: string
  source: WorkoutSource
  verificationStatus: 'VERIFIED' | 'UNVERIFIED'
}

export interface RunningTrainingData {
  plannedWorkouts: PlannedWorkout[]
  actualWorkouts: ActualWorkout[]
}
