'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { FileText, Plus, Search, Calendar, User, Stethoscope } from 'lucide-react'

interface MedicalRecord {
  id: string
  patientName: string
  doctorName: string
  diagnosis: string
  symptoms: string
  treatment: string
  date: string
  status: string
}

export default function MedicalRecordsPage() {
  const [records, setRecords] = useState<MedicalRecord[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPatient, setSelectedPatient] = useState('all')

  useEffect(() => {
    // Mock data - replace with API call
    setRecords([
      {
        id: '1',
        patientName: 'John Doe',
        doctorName: 'Dr. Sarah Smith',
        diagnosis: 'Hypertension',
        symptoms: 'Headache, dizziness, elevated blood pressure',
        treatment: 'Prescribed ACE inhibitors, lifestyle modifications',
        date: '2024-01-10',
        status: 'ACTIVE'
      },
      {
        id: '2',
        patientName: 'Jane Smith',
        doctorName: 'Dr. Michael Johnson',
        diagnosis: 'Type 2 Diabetes',
        symptoms: 'Increased thirst, frequent urination, fatigue',
        treatment: 'Metformin, dietary changes, exercise routine',
        date: '2024-01-08',
        status: 'ACTIVE'
      }
    ])
  }, [])

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPatient = selectedPatient === 'all' || record.patientName === selectedPatient
    return matchesSearch && matchesPatient
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800'
      case 'RESOLVED': return 'bg-blue-100 text-blue-800'
      case 'CHRONIC': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Medical Records</h1>
          <p className="text-gray-600">View and manage patient medical records</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Record
        </Button>
      </div>

      {/* Search and Filter */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedPatient} onValueChange={setSelectedPatient}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by patient" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patients</SelectItem>
                <SelectItem value="John Doe">John Doe</SelectItem>
                <SelectItem value="Jane Smith">Jane Smith</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Medical Records List */}
      <div className="grid gap-4">
        {filteredRecords.map((record) => (
          <Card key={record.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold text-lg">Medical Record</span>
                  <Badge className={getStatusColor(record.status)}>
                    {record.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {record.date}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Patient:</span>
                    <span>{record.patientName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Doctor:</span>
                    <span>{record.doctorName}</span>
                  </div>
                </div>
                <div>
                  <div className="mb-2">
                    <span className="font-medium">Diagnosis:</span>
                    <p className="text-sm text-gray-700">{record.diagnosis}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <span className="font-medium text-sm">Symptoms:</span>
                  <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                    {record.symptoms}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-sm">Treatment:</span>
                  <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                    {record.treatment}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="outline" size="sm">View Full Record</Button>
                <Button variant="outline" size="sm">Print</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Record Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Add Medical Record</CardTitle>
              <CardDescription>Create a new medical record entry</CardDescription>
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
                  <Label htmlFor="doctor">Doctor</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Dr. Sarah Smith</SelectItem>
                      <SelectItem value="2">Dr. Michael Johnson</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="diagnosis">Diagnosis</Label>
                <Input id="diagnosis" placeholder="Enter diagnosis" />
              </div>
              
              <div>
                <Label htmlFor="symptoms">Symptoms</Label>
                <Textarea id="symptoms" placeholder="Describe symptoms" rows={3} />
              </div>
              
              <div>
                <Label htmlFor="treatment">Treatment Plan</Label>
                <Textarea id="treatment" placeholder="Describe treatment plan" rows={3} />
              </div>
              
              <div>
                <Label htmlFor="status">Status</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="RESOLVED">Resolved</SelectItem>
                    <SelectItem value="CHRONIC">Chronic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={() => setShowAddForm(false)} className="flex-1">
                  Save Record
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