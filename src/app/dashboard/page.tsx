"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AnimatedStatsCard, AnimatedCard } from "@/components/animated-card"
import { AnimatedList } from "@/components/animated-list"
import { 
  BookOpen, 
  Users, 
  Video, 
  Clock, 
  TrendingUp,
  PlayCircle,
  Star
} from "lucide-react"

interface DashboardStats {
  totalCourses: number
  totalStudents: number
  totalVideos: number
  totalDuration: number
}

interface RecentActivity {
  id: string
  type: "course" | "video" | "enrollment"
  title: string
  description: string
  timestamp: string
}

interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [stats, setStats] = useState<DashboardStats>({
    totalCourses: 0,
    totalStudents: 0,
    totalVideos: 0,
    totalDuration: 0
  })
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])

  useEffect(() => {
    // Mock user data - in real app, this would come from auth
    setUser({
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "INSTRUCTOR"
    })

    // Mock stats data
    setStats({
      totalCourses: 12,
      totalStudents: 234,
      totalVideos: 89,
      totalDuration: 1245
    })

    // Mock recent activity
    setRecentActivity([
      {
        id: "1",
        type: "course",
        title: "New Course Published",
        description: "Advanced React Patterns",
        timestamp: "2 hours ago"
      },
      {
        id: "2",
        type: "enrollment",
        title: "New Student Enrolled",
        description: "Sarah Johnson enrolled in Web Development",
        timestamp: "5 hours ago"
      },
      {
        id: "3",
        type: "video",
        title: "Video Uploaded",
        description: "Chapter 3: State Management",
        timestamp: "1 day ago"
      }
    ])
  }, [])

  if (!user) {
    return <div>Loading...</div>
  }

  const getRoleBasedContent = () => {
    switch (user.role) {
      case "ADMIN":
        return {
          title: "Admin Dashboard",
          description: "Overview of your learning platform",
          stats: [
            { title: "Total Courses", value: stats.totalCourses, icon: BookOpen },
            { title: "Total Students", value: stats.totalStudents, icon: Users },
            { title: "Total Videos", value: stats.totalVideos, icon: Video },
            { title: "Total Duration", value: `${Math.floor(stats.totalDuration / 60)}h`, icon: Clock }
          ]
        }
      case "INSTRUCTOR":
        return {
          title: "Instructor Dashboard",
          description: "Manage your courses and students",
          stats: [
            { title: "My Courses", value: stats.totalCourses, icon: BookOpen },
            { title: "Total Students", value: stats.totalStudents, icon: Users },
            { title: "Total Videos", value: stats.totalVideos, icon: Video },
            { title: "Total Duration", value: `${Math.floor(stats.totalDuration / 60)}h`, icon: Clock }
          ]
        }
      case "USER":
        return {
          title: "My Learning Dashboard",
          description: "Continue your learning journey",
          stats: [
            { title: "Enrolled Courses", value: 5, icon: BookOpen },
            { title: "Completed", value: 12, icon: Star },
            { title: "In Progress", value: 3, icon: PlayCircle },
            { title: "Learning Time", value: "24h", icon: Clock }
          ]
        }
      default:
        return {
          title: "Dashboard",
          description: "Welcome to LMS Platform",
          stats: []
        }
    }
  }

  const roleContent = getRoleBasedContent()

  return (
    <DashboardLayout user={user}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <AnimatedCard>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{roleContent.title}</h1>
              <p className="text-muted-foreground">{roleContent.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                <TrendingUp className="mr-1 h-3 w-3" />
                Active
              </Badge>
            </div>
          </div>
        </AnimatedCard>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {roleContent.stats.map((stat, index) => (
            <AnimatedStatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              delay={index}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Activity */}
          <AnimatedCard delay={4}>
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates and activities</CardDescription>
              </CardHeader>
              <CardContent>
                <AnimatedList>
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 py-2">
                      <div className="flex-shrink-0">
                        {activity.type === "course" && <BookOpen className="h-5 w-5 text-blue-500" />}
                        {activity.type === "video" && <Video className="h-5 w-5 text-green-500" />}
                        {activity.type === "enrollment" && <Users className="h-5 w-5 text-purple-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <p className="text-sm text-muted-foreground">{activity.description}</p>
                      </div>
                      <div className="text-sm text-muted-foreground">{activity.timestamp}</div>
                    </div>
                  ))}
                </AnimatedList>
              </CardContent>
            </Card>
          </AnimatedCard>

          {/* Progress Overview */}
          <AnimatedCard delay={5}>
            <Card>
              <CardHeader>
                <CardTitle>Progress Overview</CardTitle>
                <CardDescription>Your learning progress this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Course Completion</span>
                      <span className="text-sm text-muted-foreground">75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Video Watched</span>
                      <span className="text-sm text-muted-foreground">60%</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Assignments</span>
                      <span className="text-sm text-muted-foreground">90%</span>
                    </div>
                    <Progress value={90} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>
        </div>

        {/* Quick Actions */}
        {user.role === "INSTRUCTOR" && (
          <AnimatedCard delay={6}>
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks for instructors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button className="flex-1">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Create Course
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Video className="mr-2 h-4 w-4" />
                    Upload Video
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Users className="mr-2 h-4 w-4" />
                    View Students
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>
        )}
      </div>
    </DashboardLayout>
  )
}