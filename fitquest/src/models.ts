export type BodyType = 'lean' | 'skinny-fat' | 'overfat' | 'muscular'
export type Goal = 'bulk' | 'cut' | 'maintain'

export type RoadmapTaskType = 'workout' | 'nutrition'

export type RoadmapTask = {
  id: string
  type: RoadmapTaskType
  title: string
  target?: string
  completed: boolean
  xp: number
}

export type UserProfile = {
  uid: string
  displayName: string
  weightKg: number
  heightCm: number
  bodyType: BodyType
  goal: Goal
  gymDaysPerWeek: number
  createdAt: number
  currentStreak: number
  bestStreak: number
  lastCompletedDate?: string
  xp: number
  level: number
  prBench: number
  prSquat: number
  prDeadlift: number
  strengthScore: number
}

export type RoadmapDoc = {
  date: string
  createdAt: number
  tasks: RoadmapTask[]
  completedCount: number
  totalCount: number
  completed: boolean
}

export type LiftType = 'bench' | 'squat' | 'deadlift'

export type WorkoutLog = {
  id: string
  createdAt: number
  date: string
  liftType: LiftType
  weight: number
  reps: number
  sets: number
  estimated1RM: number
  volume: number
}

export type NutritionLog = {
  date: string
  createdAt: number
  calories: number
  protein: number
}

