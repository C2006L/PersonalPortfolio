import type { RunningTrainingData } from '../types/running-training'

// Dates use YYYY-MM-DD (Asia/Shanghai), distances use kilometres and durations use seconds.
export const runningTrainingData: RunningTrainingData = {
  plannedWorkouts: [],
  actualWorkouts: [
    {
      id: 'garmin-2026-12-06', date: '2026-12-06', title: '跑步',
      distance: 10.22, duration: 2883, averagePace: '4:42/km',
      source: 'GARMIN', verificationStatus: 'VERIFIED'
    },
    {
      id: 'garmin-2026-12-07', date: '2026-12-07', title: '有氧跑',
      distance: 10.1, duration: 3299, averagePace: '5:27/km', averageHeartRate: 136,
      source: 'GARMIN', verificationStatus: 'VERIFIED'
    },
    {
      id: 'garmin-2026-12-08', date: '2026-12-08', title: '有氧跑',
      distance: 10.05, duration: 3252, averagePace: '5:24/km', averageHeartRate: 148,
      source: 'GARMIN', verificationStatus: 'VERIFIED'
    },
    {
      id: 'garmin-2026-12-10', date: '2026-12-10', title: '操场间歇跑',
      distance: 14.33, duration: 4103, averagePace: '4:46/km', averageHeartRate: 158,
      source: 'GARMIN', verificationStatus: 'VERIFIED',
      notes: '主课 6 组，共 9.61 km，用时 33:46.0，平均配速 3:31/km。',
      segments: [
        { distance: 1.6, duration: 338.6, pace: '3:32/km' },
        { distance: 1.61, duration: 336.5, pace: '3:29/km' },
        { distance: 1.6, duration: 338.7, pace: '3:32/km' },
        { distance: 1.6, duration: 343.9, pace: '3:35/km' },
        { distance: 1.6, duration: 337.4, pace: '3:31/km' },
        { distance: 1.6, duration: 330.8, pace: '3:27/km' }
      ]
    }
  ]
}
