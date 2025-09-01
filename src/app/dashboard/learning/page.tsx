"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  BookOpen, 
  Play, 
  Clock, 
  Star,
  CheckCircle,
  TrendingUp
} from "lucide-react"
import { getMyEnrollmentsAction } from "@/actions/courses"
import Link from "next/link"

interface Enrollment {
  id: string
  userId: string
  courseId: string
  progress: number
  completedLessons: string
  enrolledAt: string
  updatedAt: string
  course: {
    id: string
    title: string
    description: string
    thumbnail?: string
    instructor: {
      id: string
      name: string
      email: string
    }
    lessons: Array<{
      id: string
      title: string
      order: number
    }>
  }
}

interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

export default function LearningPage() {
  const [user, setUser] = useState<User | null>(null)
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock user data - in real app, this would come from auth
    setUser({
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "USER"
    })

    fetchEnrollments()
  }, [])

  const fetchEnrollments = async () => {
    try {
      const result = await getMyEnrollmentsAction()
      if (result.success) {
        setEnrollments(result.enrollments)
      }
    } catch (error) {
      console.error("Failed to fetch enrollments")
    } finally {
      setIsLoading(false)
    }
  }

  const getCompletedLessons = (completedLessonsString: string) => {
    try {
      return JSON.parse(completedLessonsString).length || 0
    } catch {
      return 0
    }
  }

  const getOverallStats = () => {
    const totalEnrollments = enrollments.length
    const completedCourses = enrollments.filter(e => e.progress === 100).length
    const inProgressCourses = enrollments.filter(e => e.progress > 0 && e.progress < 100).length
    const totalLessons = enrollments.reduce((acc, e) => acc + e.course.lessons.length, 0)
    const completedLessons = enrollments.reduce((acc, e) => acc + getCompletedLessons(e.completedLessons), 0)
    
    return {
      totalEnrollments,
      completedCourses,
      inProgressCourses,
      totalLessons,
      completedLessons,
      overallProgress: totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0
    }
  }

  const stats = getOverallStats()

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <DashboardLayout user={user}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Learning</h1>
            <p className="text-muted-foreground">Continue your learning journey</p>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            <TrendingUp className="mr-1 h-3 w-3" />
            {stats.overallProgress.toFixed(0)}% Complete
          </Badge>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalEnrollments}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completedCourses}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.inProgressCourses}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lessons Completed</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completedLessons}/{stats.totalLessons}</div>
            </CardContent>
          </Card>
        </div>

        {/* Overall Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Progress</CardTitle>
            <CardDescription>Your learning progress across all courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Completion Rate</span>
                <span className="text-sm text-muted-foreground">{stats.overallProgress.toFixed(0)}%</span>
              </div>
              <Progress value={stats.overallProgress} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Enrolled Courses */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">My Courses</h2>
          
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-2 bg-muted rounded"></div>
                      <div className="h-2 bg-muted rounded w-3/4"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : enrollments.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {enrollments.map((enrollment) => {
                const completedLessons = getCompletedLessons(enrollment.completedLessons)
                const totalLessons = enrollment.course.lessons.length
                const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0
                
                return (
                  <Card key={enrollment.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-lg">{enrollment.course.title}</CardTitle>
                          <CardDescription>{enrollment.course.description}</CardDescription>
                        </div>
                        <Badge variant={progress === 100 ? "default" : "secondary"}>
                          {progress === 100 ? "Completed" : "In Progress"}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Progress</span>
                            <span>{progress.toFixed(0)}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{completedLessons}/{totalLessons} lessons completed</span>
                          <span>by {enrollment.course.instructor.name}</span>
                        </div>
                        
                        <div className="flex gap-2">
                          <Link href={`/dashboard/learning/${enrollment.course.id}`} className="flex-1">
                            <Button size="sm" className="w-full">
                              <Play className="mr-2 h-4 w-4" />
                              {progress === 100 ? "Review" : "Continue"}
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-medium">No courses enrolled</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Start learning by enrolling in your first course
                </p>
                <Link href="/dashboard/courses">
                  <Button className="mt-4">
                    Browse Courses
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}