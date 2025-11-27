'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, User, Stethoscope, Users, Shield, TestTube, Pill, Calendar, Activity } from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  role: string
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return null
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome back, {user.name}!
        </h2>
        <p className="text-gray-600">
          Here's your dashboard for {user.role.replace('_', ' ').toLowerCase()} operations.
        </p>
      </div>

      {/* Role-specific dashboard content */}
      <RoleDashboard user={user} />
    </div>
  )
}

function RoleDashboard({ user }: { user: User }) {
  switch (user.role) {
    case 'PATIENT':
      return <PatientDashboard />
    case 'DOCTOR':
      return <DoctorDashboard />
    case 'NURSE':
      return <NurseDashboard />
    case 'ADMIN':
      return <AdminDashboard />
    case 'LAB_TECHNICIAN':
      return <LabTechnicianDashboard />
    case 'PHARMACIST':
      return <PharmacistDashboard />
    default:
      return <div>Unknown role</div>
  }
}

function PatientDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-red-500" />
            <span>Medical History</span>
          </CardTitle>
          <CardDescription>View your complete medical records</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View History</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Pill className="w-5 h-5 text-blue-500" />
            <span>Prescriptions</span>
          </CardTitle>
          <CardDescription>Access your current medications</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Prescriptions</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TestTube className="w-5 h-5 text-green-500" />
            <span>Lab Reports</span>
          </CardTitle>
          <CardDescription>Check your test results</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Reports</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-purple-500" />
            <span>Appointments</span>
          </CardTitle>
          <CardDescription>Book and manage appointments</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Book Appointment</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-orange-500" />
            <span>Vital Signs</span>
          </CardTitle>
          <CardDescription>Monitor your vital signs</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Vitals</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="w-5 h-5 text-indigo-500" />
            <span>Personal Info</span>
          </CardTitle>
          <CardDescription>Update your personal details</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Update Info</Button>
        </CardContent>
      </Card>
    </div>
  )
}

function DoctorDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-500" />
            <span>Patient Records</span>
          </CardTitle>
          <CardDescription>Manage patient medical records</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Patients</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Stethoscope className="w-5 h-5 text-green-500" />
            <span>Diagnosis</span>
          </CardTitle>
          <CardDescription>Add new diagnosis and treatment plans</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Add Diagnosis</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Pill className="w-5 h-5 text-purple-500" />
            <span>Prescriptions</span>
          </CardTitle>
          <CardDescription>Manage patient prescriptions</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Manage Prescriptions</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-red-500" />
            <span>Appointments</span>
          </CardTitle>
          <CardDescription>View and manage appointments</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Appointments</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-yellow-500" />
            <span>Patient Vitals</span>
          </CardTitle>
          <CardDescription>Monitor patient vital signs</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Vitals</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TestTube className="w-5 h-5 text-indigo-500" />
            <span>Lab Results</span>
          </CardTitle>
          <CardDescription>Review patient lab test results</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Results</Button>
        </CardContent>
      </Card>
    </div>
  )
}

function NurseDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-red-500" />
            <span>Patient Vitals</span>
          </CardTitle>
          <CardDescription>Monitor patient vital signs</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Monitor Vitals</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-500" />
            <span>Patient Care</span>
          </CardTitle>
          <CardDescription>Assist with patient care</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Patient Care</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Stethoscope className="w-5 h-5 text-green-500" />
            <span>Doctor Support</span>
          </CardTitle>
          <CardDescription>Assist doctors in patient care</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Assist Doctors</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-purple-500" />
            <span>Ward Management</span>
          </CardTitle>
          <CardDescription>Manage ward and bed information</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Manage Wards</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-yellow-500" />
            <span>Appointments</span>
          </CardTitle>
          <CardDescription>View patient appointments</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Appointments</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Pill className="w-5 h-5 text-indigo-500" />
            <span>Medication</span>
          </CardTitle>
          <CardDescription>Administer medications</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Administer Meds</Button>
        </CardContent>
      </Card>
    </div>
  )
}

function AdminDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-500" />
            <span>User Management</span>
          </CardTitle>
          <CardDescription>Add/remove doctors and staff</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Manage Users</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-red-500" />
            <span>System Security</span>
          </CardTitle>
          <CardDescription>Manage system permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Security Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-green-500" />
            <span>System Overview</span>
          </CardTitle>
          <CardDescription>View system statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Statistics</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Stethoscope className="w-5 h-5 text-purple-500" />
            <span>Doctor Management</span>
          </CardTitle>
          <CardDescription>Manage doctor accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Manage Doctors</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Pill className="w-5 h-5 text-yellow-500" />
            <span>Pharmacy Management</span>
          </CardTitle>
          <CardDescription>Oversee pharmacy operations</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Manage Pharmacy</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-indigo-500" />
            <span>Appointment Overview</span>
          </CardTitle>
          <CardDescription>View all appointments</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View All Appointments</Button>
        </CardContent>
      </Card>
    </div>
  )
}

function LabTechnicianDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TestTube className="w-5 h-5 text-green-500" />
            <span>Test Results</span>
          </CardTitle>
          <CardDescription>Upload lab test results</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Upload Results</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-blue-500" />
            <span>Test Reports</span>
          </CardTitle>
          <CardDescription>Manage patient test reports</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Manage Reports</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-purple-500" />
            <span>Patient Tests</span>
          </CardTitle>
          <CardDescription>View pending patient tests</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Tests</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-yellow-500" />
            <span>Lab Analytics</span>
          </CardTitle>
          <CardDescription>View laboratory statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Analytics</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-indigo-500" />
            <span>Test Schedule</span>
          </CardTitle>
          <CardDescription>View scheduled tests</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Schedule</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Stethoscope className="w-5 h-5 text-red-500" />
            <span>Doctor Requests</span>
          </CardTitle>
          <CardDescription>View doctor test requests</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Requests</Button>
        </CardContent>
      </Card>
    </div>
  )
}

function PharmacistDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Pill className="w-5 h-5 text-blue-500" />
            <span>Prescriptions</span>
          </CardTitle>
          <CardDescription>Manage patient prescriptions</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Manage Prescriptions</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-green-500" />
            <span>Medicine Stock</span>
          </CardTitle>
          <CardDescription>Update medicine inventory</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Update Stock</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-red-500" />
            <span>Dispense Medicines</span>
          </CardTitle>
          <CardDescription>Process medication requests</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Dispense Medicines</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-purple-500" />
            <span>Patient Orders</span>
          </CardTitle>
          <CardDescription>View patient medication orders</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View Orders</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-yellow-500" />
            <span>Inventory Reports</span>
          </CardTitle>
          <CardDescription>Generate inventory reports</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Generate Reports</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-indigo-500" />
            <span>Order History</span>
          </CardTitle>
          <CardDescription>View order history</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">View History</Button>
        </CardContent>
      </Card>
    </div>
  )
}