export type TrainingPhaseCode = 'BASE' | 'BUILD' | 'PEAK' | 'TAPER' | 'RACE'
export type WorkoutType = 'E' | 'M' | 'T' | 'I' | 'R' | 'L' | 'REST'
export type WorkoutStatus = 'PLANNED' | 'COMPLETED' | 'MODIFIED' | 'REST' | 'MISSED'
export type WorkoutSource = 'GARMIN' | 'HUAWEI' | 'MANUAL' | 'SUMMARY' | 'UNVERIFIED'

export interface TrainingPhase {
  code: TrainingPhaseCode
  goal?: string
  focus?: string
  mileage?: string
}

export interface TrainingCycle {
  id: string
  name: string
  goal: string
  startDate: string
  endDate: string
  currentPhase: TrainingPhaseCode | null
  totalWeeks: number
  status: 'PLANNED' | 'ACTIVE' | 'COMPLETED'
  phases: TrainingPhase[]
}

export interface WeekDates {
  startDate: string
  endDate: string
}

export interface TrainingReview {
  summary: string
  keyWorkout?: string
  mileageChange?: string
  fatigue?: string
  condition?: string
  issues?: string
  nextWeek?: string
}

export interface TrainingWeek extends WeekDates {
  id: string
  cycleId: string
  weekNumber: number
  plannedMileage?: number | null
  review?: TrainingReview
}

export interface PlannedWorkout {
  id: string
  weekId: string
  date: string
  type: WorkoutType
  title: string
  purpose?: string
  plannedDistance?: number | null
  targetPace?: string
  warmup?: string
  mainSet?: string
  recovery?: string
  cooldown?: string
  precautions?: string
  status: WorkoutStatus
  actualWorkoutId?: string | null
  adjustment?: {
    summary: string
    date?: string
    distance?: number | null
    targetPace?: string
  }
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
  distance?: number | null
  duration?: number | null
  averagePace?: string
  averageHeartRate?: number | null
  segments?: WorkoutSegment[]
  perceivedExertion?: number | null
  notes?: string
  source: WorkoutSource
  verificationStatus: 'VERIFIED' | 'UNVERIFIED'
}

export interface RunningTrainingData {
  cycles: TrainingCycle[]
  weeks: TrainingWeek[]
  plannedWorkouts: PlannedWorkout[]
  actualWorkouts: ActualWorkout[]
}
