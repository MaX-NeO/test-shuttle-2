"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Sidebar } from "@/components/ui/sidebar"
import { SidebarContent, SidebarFooter, SidebarHeader, SidebarProvider } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/theme-toggle"
import { PageTransition } from "@/components/page-transition"
import { 
  Home, 
  BookOpen, 
  Users, 
  Settings, 
  LogOut, 
  Menu,
  Video,
  BarChart3,
  GraduationCap
} from "lucide-react"
import Link from "next/link"
import { logoutAction } from "@/actions/auth"

interface DashboardLayoutProps {
  children: React.ReactNode
  user: {
    id: string
    name: string
    email: string
    role: string
    avatar?: string
  }
}

const navigation = {
  ADMIN: [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Courses", href: "/dashboard/courses", icon: BookOpen },
    { name: "Users", href: "/dashboard/users", icon: Users },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ],
  INSTRUCTOR: [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "My Courses", href: "/dashboard/courses", icon: BookOpen },
    { name: "Students", href: "/dashboard/students", icon: Users },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ],
  USER: [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "My Learning", href: "/dashboard/learning", icon: GraduationCap },
    { name: "Courses", href: "/dashboard/courses", icon: BookOpen },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ],
}

export function DashboardLayout({ children, user }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()

  const handleLogout = async () => {
    await logoutAction()
  }

  const userNavigation = navigation[user.role as keyof typeof navigation] || navigation.USER

  const SidebarContentComponent = () => (
    <div className="flex h-full flex-col">
      <SidebarHeader className="border-sidebar-border p-6">
        <div className="flex items-center gap-2">
          <Video className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-lg font-semibold">LMS Platform</h1>
            <p className="text-xs text-muted-foreground">{user.role}</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="flex-1 overflow-y-auto">
        <nav className="space-y-2 p-4">
          {userNavigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-sidebar-accent"
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </SidebarContent>
      
      <SidebarFooter className="border-sidebar-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="h-8 w-8 p-0"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </SidebarFooter>
    </div>
  )

  return (
    <SidebarProvider>
      <div className="flex h-screen">
        {/* Desktop Sidebar */}
        <Sidebar className="hidden lg:flex">
          <SidebarContentComponent />
        </Sidebar>

        {/* Mobile Sidebar */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContentComponent />
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          {/* Mobile Header */}
          <div className="lg:hidden border-b border-sidebar-border bg-background p-4">
            <div className="flex items-center justify-between">
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)}>
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <div className="flex items-center gap-2">
                <Video className="h-6 w-6 text-primary" />
                <span className="font-semibold">LMS Platform</span>
              </div>
              <ThemeToggle />
            </div>
          </div>

          {/* Page Content */}
          <main className="h-full overflow-y-auto bg-background">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}