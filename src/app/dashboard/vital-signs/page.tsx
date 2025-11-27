'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Activity, Plus, Search, User, Calendar, TrendingUp, TrendingDown } from 'lucide-react'

interface VitalRecord {
  id: string
  patientName: string
  nurseName: string
  temperature: number
  bloodPressure: string
  heartRate: number
  weight: number
  height: number
  oxygenSaturation: number
  date: string
  time: string
}

export default function VitalSignsPage() {
  const [vitals, setVitals] = useState<VitalRecord[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Mock data - replace with API call
    setVitals([
      {
        id: '1',
        patientName: 'John Doe',
        nurseName: 'Nurse Johnson',
        temperature: 98.6,
        bloodPressure: '120/80',
        heartRate: 72,
        weight: 180,
        height: 72,
        oxygenSaturation: 98,
        date: '2024-01-15',
        time: '08:00 AM'
      },
      {
        id: '2',
        patientName: 'Jane Smith',
        nurseName: 'Nurse Williams',
        temperature: 99.2,
        bloodPressure: '130/85',
        heartRate: 78,
        weight: 150,
        height: 65,
        oxygenSaturation: 97,
        date: '2024-01-15',
        time: '09:30 AM'
      }
    ])
  }, [])

  const filteredVitals = vitals.filter(vital => {
    return vital.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           vital.nurseName.toLowerCase().includes(searchTerm.toLowerCase())
  })

  const getVitalStatus = (vital: string, value: number | string) => {
    switch (vital) {
      case 'temperature':
        if (typeof value === 'number') {
          if (value >= 99.5) return { color: 'text-red-600', icon: TrendingUp, status: 'High' }
          if (value <= 97.0) return { color: 'text-blue-600', icon: TrendingDown, status: 'Low' }
        }
        return { color: 'text-green-600', icon: Activity, status: 'Normal' }
      case 'heartRate':
        if (typeof value === 'number') {
          if (value > 100) return { color: 'text-red-600', icon: TrendingUp, status: 'High' }
          if (value < 60) return { color: 'text-blue-600', icon: TrendingDown, status: 'Low' }
        }
        return { color: 'text-green-600', icon: Activity, status: 'Normal' }
      default:
        return { color: 'text-green-600', icon: Activity, status: 'Normal' }
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vital Signs</h1>
          <p className="text-gray-600">Monitor patient vital signs</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Record Vitals
        </Button>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search vital records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Vital Signs List */}
      <div className="grid gap-4">
        {filteredVitals.map((vital) => (
          <Card key={vital.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-red-500" />
                  <span className="font-semibold text-lg">{vital.patientName}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {vital.date} at {vital.time}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Patient:</span>
                    <span>{vital.patientName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Nurse:</span>
                    <span>{vital.nurseName}</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Recorded by</div>
                  <div className="font-medium">{vital.nurseName}</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="bg-blue-50 p-3 rounded">
                  <div className="text-sm text-gray-600">Temperature</div>
                  <div className="text-lg font-semibold text-blue-600">{vital.temperature}°F</div>
                </div>
                <div className="bg-green-50 p-3 rounded">
                  <div className="text-sm text-gray-600">Blood Pressure</div>
                  <div className="text-lg font-semibold text-green-600">{vital.bloodPressure}</div>
                </div>
                <div className="bg-red-50 p-3 rounded">
                  <div className="text-sm text-gray-600">Heart Rate</div>
                  <div className="text-lg font-semibold text-red-600">{vital.heartRate} bpm</div>
                </div>
                <div className="bg-purple-50 p-3 rounded">
                  <div className="text-sm text-gray-600">Weight</div>
                  <div className="text-lg font-semibold text-purple-600">{vital.weight} lbs</div>
                </div>
                <div className="bg-yellow-50 p-3 rounded">
                  <div className="text-sm text-gray-600">Height</div>
                  <div className="text-lg font-semibold text-yellow-600">{vital.height}"</div>
                </div>
                <div className="bg-indigo-50 p-3 rounded">
                  <div className="text-sm text-gray-600">O₂ Saturation</div>
                  <div className="text-lg font-semibold text-indigo-600">{vital.oxygenSaturation}%</div>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm">View History</Button>
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="outline" size="sm">Print Report</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Vitals Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Record Vital Signs</CardTitle>
              <CardDescription>Enter patient vital signs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patient">Patient</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">John Doe</SelectItem>
                      <SelectItem value="2">Jane Smith</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="nurse">Nurse</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select nurse" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Nurse Johnson</SelectItem>
                      <SelectItem value="2">Nurse Williams</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="temperature">Temperature (°F)</Label>
                  <Input id="temperature" type="number" step="0.1" placeholder="98.6" />
                </div>
                <div>
                  <Label htmlFor="bloodPressure">Blood Pressure</Label>
                  <Input id="bloodPressure" placeholder="120/80" />
                </div>
                <div>
                  <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
                  <Input id="heartRate" type="number" placeholder="72" />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="weight">Weight (lbs)</Label>
                  <Input id="weight" type="number" placeholder="180" />
                </div>
                <div>
                  <Label htmlFor="height">Height (inches)</Label>
                  <Input id="height" type="number" placeholder="72" />
                </div>
                <div>
                  <Label htmlFor="oxygenSaturation">O₂ Saturation (%)</Label>
                  <Input id="oxygenSaturation" type="number" placeholder="98" />
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={() => setShowAddForm(false)} className="flex-1">
                  Save Vitals
                </Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}