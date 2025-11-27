'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Heart, 
  User, 
  Stethoscope, 
  Users, 
  Shield, 
  TestTube, 
  Pill,
  Calendar,
  FileText,
  Activity,
  Package,
  Bed,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  role: string
}

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [user, setUser] = useState<User | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useState(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  })

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/')
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'PATIENT': return <User className="w-4 h-4" />
      case 'DOCTOR': return <Stethoscope className="w-4 h-4" />
      case 'NURSE': return <Users className="w-4 h-4" />
      case 'ADMIN': return <Shield className="w-4 h-4" />
      case 'LAB_TECHNICIAN': return <TestTube className="w-4 h-4" />
      case 'PHARMACIST': return <Pill className="w-4 h-4" />
      default: return <User className="w-4 h-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'PATIENT': return 'bg-blue-100 text-blue-800'
      case 'DOCTOR': return 'bg-green-100 text-green-800'
      case 'NURSE': return 'bg-purple-100 text-purple-800'
      case 'ADMIN': return 'bg-red-100 text-red-800'
      case 'LAB_TECHNICIAN': return 'bg-yellow-100 text-yellow-800'
      case 'PHARMACIST': return 'bg-indigo-100 text-indigo-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const navigationItems = [
    {
      title: 'Dashboard',
      href: '/dashboard',
      icon: <Heart className="w-4 h-4" />,
      roles: ['PATIENT', 'DOCTOR', 'NURSE', 'ADMIN', 'LAB_TECHNICIAN', 'PHARMACIST']
    },
    {
      title: 'Appointments',
      href: '/dashboard/appointments',
      icon: <Calendar className="w-4 h-4" />,
      roles: ['PATIENT', 'DOCTOR', 'NURSE', 'ADMIN']
    },
    {
      title: 'Medical Records',
      href: '/dashboard/medical-records',
      icon: <FileText className="w-4 h-4" />,
      roles: ['PATIENT', 'DOCTOR', 'NURSE', 'ADMIN']
    },
    {
      title: 'Prescriptions',
      href: '/dashboard/prescriptions',
      icon: <Pill className="w-4 h-4" />,
      roles: ['PATIENT', 'DOCTOR', 'PHARMACIST', 'ADMIN']
    },
    {
      title: 'Lab Reports',
      href: '/dashboard/lab-reports',
      icon: <TestTube className="w-4 h-4" />,
      roles: ['PATIENT', 'DOCTOR', 'LAB_TECHNICIAN', 'ADMIN']
    },
    {
      title: 'Vital Signs',
      href: '/dashboard/vital-signs',
      icon: <Activity className="w-4 h-4" />,
      roles: ['PATIENT', 'DOCTOR', 'NURSE', 'ADMIN']
    },
    {
      title: 'Medicine Inventory',
      href: '/dashboard/medicine-inventory',
      icon: <Package className="w-4 h-4" />,
      roles: ['PHARMACIST', 'ADMIN', 'DOCTOR']
    },
    {
      title: 'Ward Management',
      href: '/dashboard/ward-management',
      icon: <Bed className="w-4 h-4" />,
      roles: ['NURSE', 'ADMIN', 'DOCTOR']
    },
    {
      title: 'Billing & Insurance',
      href: '/dashboard/billing',
      icon: <CreditCard className="w-4 h-4" />,
      roles: ['PATIENT', 'ADMIN', 'DOCTOR']
    },
    {
      title: 'User Management',
      href: '/dashboard/users',
      icon: <Users className="w-4 h-4" />,
      roles: ['ADMIN']
    },
    {
      title: 'Settings',
      href: '/dashboard/settings',
      icon: <Settings className="w-4 h-4" />,
      roles: ['PATIENT', 'DOCTOR', 'NURSE', 'ADMIN', 'LAB_TECHNICIAN', 'PHARMACIST']
    }
  ]

  const filteredNavigationItems = user 
    ? navigationItems.filter(item => item.roles.includes(user.role))
    : []

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <Heart className="w-8 h-8 text-red-500" />
              <h1 className="text-xl font-bold text-gray-900">Hospital Management System</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {getRoleIcon(user.role)}
                <div>
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <Badge className={getRoleColor(user.role)}>
                    {user.role.replace('_', ' ').toLowerCase()}
                  </Badge>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:inset-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          pt-16 lg:pt-0
        `}>
          <nav className="mt-5 px-2 space-y-1">
            {filteredNavigationItems.map((item) => (
              <Button
                key={item.href}
                variant={pathname === item.href ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => {
                  router.push(item.href)
                  setSidebarOpen(false)
                }}
              >
                {item.icon}
                <span className="ml-2">{item.title}</span>
              </Button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <div className="px-4 py-6 sm:px-0">
              {children}
            </div>
          </div>
        </main>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}