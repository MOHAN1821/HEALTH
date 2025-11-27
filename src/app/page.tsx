'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Heart, User, Stethoscope, Users, Shield, TestTube, Pill } from 'lucide-react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, role }),
      })

      if (response.ok) {
        const data = await response.json()
        localStorage.setItem('user', JSON.stringify(data.user))
        window.location.href = '/dashboard'
      } else {
        alert('Invalid credentials')
      }
    } catch (error) {
      alert('Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const roleIcons = {
    PATIENT: <User className="w-5 h-5" />,
    DOCTOR: <Stethoscope className="w-5 h-5" />,
    NURSE: <Users className="w-5 h-5" />,
    ADMIN: <Shield className="w-5 h-5" />,
    LAB_TECHNICIAN: <TestTube className="w-5 h-5" />,
    PHARMACIST: <Pill className="w-5 h-5" />,
  }

  const roleDescriptions = {
    PATIENT: 'View medical history, book appointments',
    DOCTOR: 'Manage patient records, add diagnosis',
    NURSE: 'Monitor patient vitals, assist doctors',
    ADMIN: 'Manage users, system security',
    LAB_TECHNICIAN: 'Upload test results, manage reports',
    PHARMACIST: 'Manage prescriptions, dispense medicines',
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8">
        {/* Left Side - Hospital Info */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="flex items-center space-x-3">
            <Heart className="w-10 h-10 text-red-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Hospital Management System</h1>
              <p className="text-gray-600">Comprehensive Healthcare Solution</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">System Features</h2>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(roleDescriptions).map(([key, description]) => (
                <div key={key} className="flex items-start space-x-2 p-3 bg-white rounded-lg shadow-sm">
                  <div className="text-blue-600 mt-0.5">
                    {roleIcons[key as keyof typeof roleIcons]}
                  </div>
                  <div>
                    <p className="font-medium text-sm capitalize text-gray-900">
                      {key.replace('_', ' ').toLowerCase()}
                    </p>
                    <p className="text-xs text-gray-600">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Login</CardTitle>
            <CardDescription className="text-center">
              Access your healthcare dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="role">Select Your Role</Label>
                <Select value={role} onValueChange={setRole} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose your role" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(roleIcons).map(([key, icon]) => (
                      <SelectItem key={key} value={key}>
                        <div className="flex items-center space-x-2">
                          {icon}
                          <span className="capitalize">{key.replace('_', ' ').toLowerCase()}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-2">Demo Accounts:</p>
              <div className="space-y-1 text-xs">
                <p><strong>Patient:</strong> patient@hospital.com</p>
                <p><strong>Doctor:</strong> doctor@hospital.com</p>
                <p><strong>Nurse:</strong> nurse@hospital.com</p>
                <p><strong>Admin:</strong> admin@hospital.com</p>
                <p><strong>Lab Tech:</strong> lab@hospital.com</p>
                <p><strong>Pharmacist:</strong> pharmacist@hospital.com</p>
                <p className="mt-2 text-gray-600">Password: password123</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}