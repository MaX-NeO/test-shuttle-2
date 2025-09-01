"use server"

import { db } from "@/lib/db"
import { auth } from "@/lib/auth"
import { createCourseSchema, createModuleSchema, createSectionSchema, updateSectionSchema, createResourceSchema, enrollmentSchema } from "@/schemas"
import { z } from "zod"
import { redirect } from "next/navigation"

export async function createCourseAction(data: z.infer<typeof createCourseSchema>) {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  const validatedFields = createCourseSchema.safeParse(data)
  
  if (!validatedFields.success) {
    throw new Error("Invalid fields")
  }

  try {
    const course = await db.course.create({
      data: {
        title: validatedFields.data.title,
        description: validatedFields.data.description,
        thumbnail: validatedFields.data.thumbnail,
        instructorId: session.user.id
      }
    })

    return { success: true, course }
  } catch (error) {
    throw new Error("Failed to create course")
  }
}

export async function createModuleAction(data: z.infer<typeof createModuleSchema>) {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  const validatedFields = createModuleSchema.safeParse(data)
  
  if (!validatedFields.success) {
    throw new Error("Invalid fields")
  }

  try {
    // Verify course ownership
    const course = await db.course.findUnique({
      where: { id: validatedFields.data.courseId }
    })

    if (!course || course.instructorId !== session.user.id) {
      throw new Error("Unauthorized")
    }

    const module = await db.module.create({
      data: {
        title: validatedFields.data.title,
        description: validatedFields.data.description,
        courseId: validatedFields.data.courseId,
        order: validatedFields.data.order
      }
    })

    return { success: true, module }
  } catch (error) {
    throw new Error("Failed to create module")
  }
}

export async function createSectionAction(data: z.infer<typeof createSectionSchema>) {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  const validatedFields = createSectionSchema.safeParse(data)
  
  if (!validatedFields.success) {
    throw new Error("Invalid fields")
  }

  try {
    // Verify module ownership through course
    const module = await db.module.findUnique({
      where: { id: validatedFields.data.moduleId },
      include: {
        course: true
      }
    })

    if (!module || module.course.instructorId !== session.user.id) {
      throw new Error("Unauthorized")
    }

    const section = await db.section.create({
      data: {
        title: validatedFields.data.title,
        description: validatedFields.data.description,
        videoUrl: validatedFields.data.videoUrl,
        content: validatedFields.data.content,
        moduleId: validatedFields.data.moduleId,
        order: validatedFields.data.order
      }
    })

    return { success: true, section }
  } catch (error) {
    throw new Error("Failed to create section")
  }
}

export async function updateSectionAction(id: string, data: z.infer<typeof updateSectionSchema>) {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  const validatedFields = updateSectionSchema.safeParse(data)
  
  if (!validatedFields.success) {
    throw new Error("Invalid fields")
  }

  try {
    // Verify section ownership through course
    const section = await db.section.findUnique({
      where: { id },
      include: {
        module: {
          include: {
            course: true
          }
        }
      }
    })

    if (!section || section.module.course.instructorId !== session.user.id) {
      throw new Error("Unauthorized")
    }

    const updatedSection = await db.section.update({
      where: { id },
      data: validatedFields.data
    })

    return { success: true, section: updatedSection }
  } catch (error) {
    throw new Error("Failed to update section")
  }
}

export async function createResourceAction(data: z.infer<typeof createResourceSchema>) {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  const validatedFields = createResourceSchema.safeParse(data)
  
  if (!validatedFields.success) {
    throw new Error("Invalid fields")
  }

  try {
    // Verify section ownership through course
    const section = await db.section.findUnique({
      where: { id: validatedFields.data.sectionId },
      include: {
        module: {
          include: {
            course: true
          }
        }
      }
    })

    if (!section || section.module.course.instructorId !== session.user.id) {
      throw new Error("Unauthorized")
    }

    const resource = await db.resource.create({
      data: {
        title: validatedFields.data.title,
        type: validatedFields.data.type,
        url: validatedFields.data.url,
        content: validatedFields.data.content,
        description: validatedFields.data.description,
        sectionId: validatedFields.data.sectionId
      }
    })

    return { success: true, resource }
  } catch (error) {
    throw new Error("Failed to create resource")
  }
}

export async function getCoursesAction() {
  try {
    const courses = await db.course.findMany({
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        modules: {
          include: {
            sections: {
              select: {
                id: true,
                title: true,
                order: true
              }
            }
          },
          orderBy: {
            order: 'asc'
          }
        },
        _count: {
          select: {
            enrollments: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return { success: true, courses }
  } catch (error) {
    throw new Error("Failed to fetch courses")
  }
}

export async function getCourseAction(id: string) {
  try {
    const course = await db.course.findUnique({
      where: { id },
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        modules: {
          include: {
            sections: {
              orderBy: {
                order: 'asc'
              }
            }
          },
          orderBy: {
            order: 'asc'
          }
        },
        enrollments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          }
        }
      }
    })

    if (!course) {
      throw new Error("Course not found")
    }

    return { success: true, course }
  } catch (error) {
    throw new Error("Failed to fetch course")
  }
}

export async function enrollInCourseAction(data: z.infer<typeof enrollmentSchema>) {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  const validatedFields = enrollmentSchema.safeParse(data)
  
  if (!validatedFields.success) {
    throw new Error("Invalid fields")
  }

  try {
    // Check if already enrolled
    const existingEnrollment = await db.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId: validatedFields.data.courseId
        }
      }
    })

    if (existingEnrollment) {
      throw new Error("Already enrolled in this course")
    }

    const enrollment = await db.enrollment.create({
      data: {
        userId: session.user.id,
        courseId: validatedFields.data.courseId,
        progress: 0,
        completedSections: "[]"
      }
    })

    return { success: true, enrollment }
  } catch (error) {
    throw new Error("Failed to enroll in course")
  }
}

export async function getMyEnrollmentsAction() {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  try {
    const enrollments = await db.enrollment.findMany({
      where: { userId: session.user.id },
      include: {
        course: {
          include: {
            instructor: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            modules: {
              include: {
                sections: {
                  select: {
                    id: true,
                    title: true,
                    order: true
                  }
                },
                orderBy: {
                  order: 'asc'
                }
              },
              orderBy: {
                order: 'asc'
              }
            }
          }
        }
      },
      orderBy: {
        enrolledAt: 'desc'
      }
    })

    return { success: true, enrollments }
  } catch (error) {
    throw new Error("Failed to fetch enrollments")
  }
}