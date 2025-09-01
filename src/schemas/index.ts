import { z } from "zod"
import { UserRole, ResourceType } from "@/types"

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters")
})

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  role: z.nativeEnum(UserRole).optional()
})

export const createCourseSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  thumbnail: z.string().url().optional()
})

export const createModuleSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  courseId: z.string().min(1, "Course ID is required"),
  order: z.number().min(0, "Order must be a positive number")
})

export const createSectionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  videoUrl: z.string().url().optional(),
  content: z.string().optional(),
  moduleId: z.string().min(1, "Module ID is required"),
  order: z.number().min(0, "Order must be a positive number")
})

export const updateSectionSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  description: z.string().optional(),
  videoUrl: z.string().url().optional(),
  content: z.string().optional(),
  order: z.number().min(0, "Order must be a positive number").optional()
})

export const createResourceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  type: z.nativeEnum(ResourceType),
  url: z.string().url().optional(),
  content: z.string().optional(),
  description: z.string().optional(),
  sectionId: z.string().min(1, "Section ID is required")
})

export const enrollmentSchema = z.object({
  courseId: z.string().min(1, "Course ID is required")
})

export const videoProgressSchema = z.object({
  sectionId: z.string().min(1, "Section ID is required"),
  watchedSeconds: z.number().min(0, "Watched seconds must be positive"),
  completed: z.boolean()
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type CreateCourseInput = z.infer<typeof createCourseSchema>
export type CreateModuleInput = z.infer<typeof createModuleSchema>
export type CreateSectionInput = z.infer<typeof createSectionSchema>
export type UpdateSectionInput = z.infer<typeof updateSectionSchema>
export type CreateResourceInput = z.infer<typeof createResourceSchema>
export type EnrollmentInput = z.infer<typeof enrollmentSchema>
export type VideoProgressInput = z.infer<typeof videoProgressSchema>