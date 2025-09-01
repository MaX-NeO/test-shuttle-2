"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { VideoPlayer } from "@/components/video-player"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { 
  Play, 
  Clock, 
  CheckCircle, 
  BookOpen, 
  FileText,
  Users,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  File,
  Video,
  Link,
  Code,
  FileText as FileTextIcon
} from "lucide-react"
import Link from "next/link"

interface Module {
  id: string
  title: string
  description?: string
  order: number
  sections: Section[]
}

interface Section {
  id: string
  title: string
  description?: string
  videoUrl?: string
  videoDuration?: number
  muxPlaybackId?: string
  content?: string
  order: number
  resources: Resource[]
}

interface Resource {
  id: string
  title: string
  type: string
  url?: string
  content?: string
  description?: string
}

interface Course {
  id: string
  title: string
  description: string
  thumbnail?: string
  instructor: {
    id: string
    name: string
    email: string
  }
  modules: Module[]
}

interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

export default function CourseLessonPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const [user, setUser] = useState<User | null>(null)
  const [course, setCourse] = useState<Course | null>(null)
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0)
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
  const [watchedProgress, setWatchedProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock user data - in real app, this would come from auth
    setUser({
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "USER"
    })

    // Mock course data with new structure - in real app, this would come from API
    const mockCourse: Course = {
      id: courseId,
      title: "Advanced React Development",
      description: "Learn advanced React patterns and best practices",
      instructor: {
        id: "2",
        name: "Jane Smith",
        email: "jane@example.com"
      },
      modules: [
        {
          id: "1",
          title: "React Fundamentals Refresher",
          description: "Quick review of core React concepts",
          order: 1,
          sections: [
            {
              id: "1",
              title: "React Hooks Deep Dive",
              description: "Understanding useState, useEffect, and custom hooks",
              videoDuration: 900,
              muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
              order: 1,
              content: "# React Hooks Deep Dive\n\nReact Hooks are functions that let you \"hook into\" React state and lifecycle features from function components.",
              resources: [
                {
                  id: "1",
                  title: "React Hooks Documentation",
                  type: "LINK",
                  url: "https://reactjs.org/docs/hooks-intro.html",
                  description: "Official React Hooks documentation"
                },
                {
                  id: "2",
                  title: "Custom Hooks Examples",
                  type: "DOCUMENT",
                  content: "# Custom Hooks Examples\n\n## useLocalStorage Hook\n```javascript\nimport { useState, useEffect } from 'react';\n\nfunction useLocalStorage(key, initialValue) {\n  const [storedValue, setStoredValue] = useState(() => {\n    try {\n      const item = window.localStorage.getItem(key);\n      return item ? JSON.parse(item) : initialValue;\n    } catch (error) {\n      console.error(error);\n      return initialValue;\n    }\n  });\n\n  const setValue = (value) => {\n    try {\n      setStoredValue(value);\n      window.localStorage.setItem(key, JSON.stringify(value));\n    } catch (error) {\n      console.error(error);\n    }\n  };\n\n  return [storedValue, setValue];\n}\n```",
                  description: "Collection of custom hook examples"
                }
              ]
            },
            {
              id: "2",
              title: "Component Patterns",
              description: "Common React component patterns and best practices",
              videoDuration: 1200,
              muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
              order: 2,
              content: "# Component Patterns\n\n## Compound Components\nCompound components are a pattern where components work together to form a complete UI.",
              resources: [
                {
                  id: "3",
                  title: "Component Patterns Guide",
                  type: "DOCUMENT",
                  content: "# Component Patterns Best Practices\n\n## When to Use Each Pattern\n\n### Compound Components\n- Use when you have multiple related components that need to share state",
                  description: "Best practices for React component patterns"
                }
              ]
            }
          ]
        },
        {
          id: "2",
          title: "Advanced State Management",
          description: "Deep dive into state management patterns",
          order: 2,
          sections: [
            {
              id: "3",
              title: "Context API",
              description: "Using React Context for state management",
              videoDuration: 1500,
              muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
              order: 1,
              content: "# Context API\n\nReact Context provides a way to pass data through the component tree without having to pass props down manually at every level.",
              resources: [
                {
                  id: "4",
                  title: "Context API Best Practices",
                  type: "LINK",
                  url: "https://kentcdodds.com/blog/how-to-use-react-context-effectively",
                  description: "Kent C. Dodds on effective Context API usage"
                }
              ]
            },
            {
              id: "4",
              title: "Redux Toolkit",
              description: "Modern Redux with Redux Toolkit",
              videoDuration: 1800,
              muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
              order: 2,
              content: "# Redux Toolkit\n\nRedux Toolkit is the official, recommended way to write Redux logic.",
              resources: [
                {
                  id: "5",
                  title: "Redux Toolkit Official Docs",
                  type: "LINK",
                  url: "https://redux-toolkit.js.org/",
                  description: "Official Redux Toolkit documentation"
                }
              ]
            }
          ]
        },
        {
          id: "3",
          title: "Performance Optimization",
          description: "Techniques for optimizing React applications",
          order: 3,
          sections: [
            {
              id: "5",
              title: "React.memo and useMemo",
              description: "Optimizing component performance with memoization",
              videoDuration: 1350,
              muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
              order: 1,
              content: "# Performance Optimization\n\n## React.memo\nReact.memo is a higher-order component that memoizes the rendered output of a component.",
              resources: [
                {
                  id: "6",
                  title: "React Performance Optimization Guide",
                  type: "LINK",
                  url: "https://reactjs.org/docs/optimizing-performance.html",
                  description: "Official React performance optimization guide"
                }
              ]
            }
          ]
        }
      ]
    }

    setCourse(mockCourse)
    setIsLoading(false)
  }, [courseId])

  const currentModule = course?.modules[currentModuleIndex]
  const currentSection = currentModule?.sections[currentSectionIndex]
  const totalModules = course?.modules.length || 0
  const totalSections = course?.modules.reduce((acc, module) => acc + module.sections.length, 0) || 0
  const completedSections = currentSectionIndex + (currentModuleIndex * (currentModule?.sections.length || 0)) // Mock completed sections

  const handleProgress = (progress: number) => {
    setWatchedProgress(progress)
  }

  const handleSectionComplete = () => {
    // In a real app, this would update the progress in the database
    console.log("Section completed!")
  }

  const goToNextSection = () => {
    if (currentModule && currentSectionIndex < currentModule.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1)
      setWatchedProgress(0)
    } else if (currentModuleIndex < totalModules - 1) {
      setCurrentModuleIndex(currentModuleIndex + 1)
      setCurrentSectionIndex(0)
      setWatchedProgress(0)
    }
  }

  const goToPreviousSection = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1)
      setWatchedProgress(0)
    } else if (currentModuleIndex > 0) {
      setCurrentModuleIndex(currentModuleIndex - 1)
      setCurrentSectionIndex(course?.modules[currentModuleIndex - 1]?.sections.length || 0)
      setWatchedProgress(0)
    }
  }

  const selectSection = (moduleIndex: number, sectionIndex: number) => {
    setCurrentModuleIndex(moduleIndex)
    setCurrentSectionIndex(sectionIndex)
    setWatchedProgress(0)
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return <File className="h-4 w-4" />
      case "VIDEO":
        return <Video className="h-4 w-4" />
      case "LINK":
        return <ExternalLink className="h-4 w-4" />
      case "DOCUMENT":
        return <FileTextIcon className="h-4 w-4" />
      case "CODE":
        return <Code className="h-4 w-4" />
      default:
        return <File className="h-4 w-4" />
    }
  }

  if (!user || !course || !currentModule || !currentSection) {
    return <div>Loading...</div>
  }

  return (
    <DashboardLayout user={user}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <Link href="/dashboard/learning" className="text-sm text-muted-foreground hover:text-primary mb-2 inline-flex items-center gap-1">
              <ChevronLeft className="h-4 w-4" />
              Back to My Learning
            </Link>
            <h1 className="text-3xl font-bold tracking-tight">{course.title}</h1>
            <p className="text-muted-foreground">{course.description}</p>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            <BookOpen className="mr-1 h-3 w-3" />
            {completedSections}/{totalSections} sections
          </Badge>
        </div>

        {/* Course Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Course Progress</CardTitle>
            <CardDescription>Your progress through this course</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Completion</span>
                <span className="text-sm text-muted-foreground">
                  {Math.round((completedSections / totalSections) * 100)}%
                </span>
              </div>
              <Progress value={(completedSections / totalSections) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Video Player and Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            {currentSection.muxPlaybackId && (
              <VideoPlayer
                playbackId={currentSection.muxPlaybackId}
                title={currentSection.title}
                description={currentSection.description}
                duration={currentSection.videoDuration}
                onProgress={handleProgress}
                onComplete={handleSectionComplete}
              />
            )}

            {/* Content and Resources */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Section Content</CardTitle>
                <CardDescription>Learning materials and resources</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="content" className="w-full">
                  <TabsList>
                    <TabsTrigger value="content">Content</TabsTrigger>
                    <TabsTrigger value="resources">Resources ({currentSection.resources.length})</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="content" className="mt-4">
                    {currentSection.content ? (
                      <div className="prose prose-sm max-w-none">
                        <pre className="whitespace-pre-wrap bg-muted p-4 rounded-lg">
                          {currentSection.content}
                        </pre>
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No content available for this section.</p>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="resources" className="mt-4">
                    {currentSection.resources.length > 0 ? (
                      <div className="space-y-3">
                        {currentSection.resources.map((resource) => (
                          <Card key={resource.id} className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-3">
                                <div className="text-primary">
                                  {getResourceIcon(resource.type)}
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-medium">{resource.title}</h4>
                                  {resource.description && (
                                    <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>
                                  )}
                                  <Badge variant="outline" className="mt-2">
                                    {resource.type}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                {resource.url && (
                                  <Button size="sm" variant="outline" asChild>
                                    <a href={resource.url} target="_blank" rel="noopener noreferrer">
                                      <ExternalLink className="h-4 w-4" />
                                    </a>
                                  </Button>
                                )}
                                {resource.content && (
                                  <Button size="sm" variant="outline">
                                    <FileText className="h-4 w-4" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No resources available for this section.</p>
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Section Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={goToPreviousSection}
                disabled={currentModuleIndex === 0 && currentSectionIndex === 0}
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              
              <div className="text-sm text-muted-foreground">
                Module {currentModuleIndex + 1}, Section {currentSectionIndex + 1} of {totalSections}
              </div>
              
              <Button
                onClick={goToNextSection}
                disabled={currentModuleIndex === totalModules - 1 && currentSectionIndex === currentModule.sections.length - 1}
              >
                Next
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Course Outline */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Outline</CardTitle>
                <CardDescription>Navigate through course modules and sections</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {course.modules.map((module, moduleIndex) => (
                    <AccordionItem key={module.id} value={`module-${module.id}`}>
                      <AccordionTrigger className="text-left">
                        <div className="flex items-center justify-between w-full pr-4">
                          <span className="font-medium">Module {module.order}: {module.title}</span>
                          <Badge variant="outline" className="ml-2">
                            {module.sections.length} sections
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pt-2">
                          {module.sections.map((section, sectionIndex) => (
                            <button
                              key={section.id}
                              onClick={() => selectSection(moduleIndex, sectionIndex)}
                              className={`w-full text-left p-3 rounded-lg border transition-colors ${
                                moduleIndex === currentModuleIndex && sectionIndex === currentSectionIndex
                                  ? "bg-primary/10 border-primary"
                                  : "hover:bg-muted border-border"
                              }`}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm font-medium">Section {section.order}</span>
                                    {(moduleIndex < currentModuleIndex || 
                                      (moduleIndex === currentModuleIndex && sectionIndex < currentSectionIndex)) && (
                                      <CheckCircle className="h-4 w-4 text-green-500" />
                                    )}
                                  </div>
                                  <h4 className="font-medium text-sm">{section.title}</h4>
                                  {section.videoDuration && (
                                    <div className="flex items-center gap-1 mt-1">
                                      <Clock className="h-3 w-3 text-muted-foreground" />
                                      <span className="text-xs text-muted-foreground">
                                        {Math.floor(section.videoDuration / 60)}m {section.videoDuration % 60}s
                                      </span>
                                    </div>
                                  )}
                                </div>
                                {moduleIndex === currentModuleIndex && sectionIndex === currentSectionIndex && (
                                  <Play className="h-4 w-4 text-primary" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            {/* Course Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Info</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-xs text-primary-foreground font-medium">
                        {course.instructor.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Instructor</p>
                      <p className="text-sm text-muted-foreground">{course.instructor.name}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">Total Modules</p>
                      <p className="text-sm text-muted-foreground">{totalModules} modules</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">Total Duration</p>
                      <p className="text-sm text-muted-foreground">
                        {Math.floor(course.modules.reduce((acc, module) => 
                          acc + module.sections.reduce((sectionAcc, section) => 
                            sectionAcc + (section.videoDuration || 0), 0), 0) / 60)} minutes
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}