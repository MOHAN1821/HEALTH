'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { TestTube, Plus, Search, Calendar, User, FileText, Upload } from 'lucide-react'

interface LabReport {
  id: string
  patientName: string
  testName: string
  result: string
  normalRange: string
  status: string
  testDate: string
  technician: string
}

export default function LabReportsPage() {
  const [reports, setReports] = useState<LabReport[]>([])
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Mock data - replace with API call
    setReports([
      {
        id: '1',
        patientName: 'John Doe',
        testName: 'Complete Blood Count',
        result: 'Normal',
        normalRange: 'RBC: 4.5-5.5, WBC: 4,000-11,000',
        status: 'COMPLETED',
        testDate: '2024-01-12',
        technician: 'Lab Tech 1'
      },
      {
        id: '2',
        patientName: 'Jane Smith',
        testName: 'Blood Glucose',
        result: '150 mg/dL',
        normalRange: '70-100 mg/dL',
        status: 'PENDING',
        testDate: '2024-01-13',
        technician: 'Lab Tech 2'
      }
    ])
  }, [])

  const filteredReports = reports.filter(report => {
    return report.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           report.testName.toLowerCase().includes(searchTerm.toLowerCase())
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Lab Reports</h1>
          <p className="text-gray-600">Manage laboratory test results</p>
        </div>
        <Button onClick={() => setShowUploadForm(true)}>
          <Upload className="w-4 h-4 mr-2" />
          Upload Report
        </Button>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search lab reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Lab Reports List */}
      <div className="grid gap-4">
        {filteredReports.map((report) => (
          <Card key={report.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <TestTube className="w-5 h-5 text-green-500" />
                  <span className="font-semibold text-lg">{report.testName}</span>
                  <Badge className={getStatusColor(report.status)}>
                    {report.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {report.testDate}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Patient:</span>
                    <span>{report.patientName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Technician:</span>
                    <span>{report.technician}</span>
                  </div>
                </div>
                <div>
                  <div className="mb-2">
                    <span className="font-medium">Result:</span>
                    <p className="text-lg font-semibold text-blue-600">{report.result}</p>
                  </div>
                  <div>
                    <span className="font-medium">Normal Range:</span>
                    <p className="text-sm text-gray-600">{report.normalRange}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">View Details</Button>
                <Button variant="outline" size="sm">Download PDF</Button>
                <Button variant="outline" size="sm">Share</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upload Report Form Modal */}
      {showUploadForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Upload Lab Report</CardTitle>
              <CardDescription>Upload new test results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                <Label htmlFor="testName">Test Name</Label>
                <Input id="testName" placeholder="Enter test name" />
              </div>
              
              <div>
                <Label htmlFor="result">Result</Label>
                <Input id="result" placeholder="Enter test result" />
              </div>
              
              <div>
                <Label htmlFor="normalRange">Normal Range</Label>
                <Input id="normalRange" placeholder="Enter normal range" />
              </div>
              
              <div>
                <Label htmlFor="file">Upload File</Label>
                <Input id="file" type="file" />
              </div>
              
              <div className="flex gap-2">
                <Button onClick={() => setShowUploadForm(false)} className="flex-1">
                  Upload Report
                </Button>
                <Button variant="outline" onClick={() => setShowUploadForm(false)} className="flex-1">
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