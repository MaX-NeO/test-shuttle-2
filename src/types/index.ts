export enum UserRole {
  ADMIN = "ADMIN",
  INSTRUCTOR = "INSTRUCTOR",
  USER = "USER"
}

export enum ResourceType {
  PDF = "PDF",
  VIDEO = "VIDEO",
  LINK = "LINK",
  DOCUMENT = "DOCUMENT",
  IMAGE = "IMAGE",
  CODE = "CODE",
  QUIZ = "QUIZ"
}

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface Course {
  id: string
  title: string
  description: string
  thumbnail?: string
  instructorId: string
  instructor: User
  modules: Module[]
  enrollments: Enrollment[]
  createdAt: Date
  updatedAt: Date
}

export interface Module {
  id: string
  title: string
  description?: string
  order: number
  courseId: string
  course: Course
  sections: Section[]
  createdAt: Date
  updatedAt: Date
}

export interface Section {
  id: string
  title: string
  description?: string
  videoUrl?: string
  videoDuration?: number
  muxPlaybackId?: string
  content?: string
  order: number
  moduleId: string
  module: Module
  resources: Resource[]
  createdAt: Date
  updatedAt: Date
}

export interface Resource {
  id: string
  title: string
  type: ResourceType
  url?: string
  content?: string
  description?: string
  sectionId: string
  section: Section
  createdAt: Date
  updatedAt: Date
}

export interface Enrollment {
  id: string
  userId: string
  user: User
  courseId: string
  course: Course
  progress: number
  completedSections: string[]
  enrolledAt: Date
  updatedAt: Date
}

export interface VideoProgress {
  id: string
  userId: string
  user: User
  sectionId: string
  section: Section
  watchedSeconds: number
  completed: boolean
  lastWatchedAt: Date
}