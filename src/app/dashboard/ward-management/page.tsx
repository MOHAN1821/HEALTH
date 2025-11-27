'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Bed, Plus, Search, Users, MapPin, AlertTriangle } from 'lucide-react'

interface Ward {
  id: string
  name: string
  capacity: number
  currentOccupancy: number
  type: string
  floor: string
  nurseInCharge: string
  status: string
}

export default function WardManagementPage() {
  const [wards, setWards] = useState<Ward[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Mock data - replace with API call
    setWards([
      {
        id: '1',
        name: 'General Ward A',
        capacity: 20,
        currentOccupancy: 18,
        type: 'General',
        floor: '1st Floor',
        nurseInCharge: 'Nurse Johnson',
        status: 'ACTIVE'
      },
      {
        id: '2',
        name: 'ICU',
        capacity: 10,
        currentOccupancy: 8,
        type: 'Intensive Care',
        floor: '2nd Floor',
        nurseInCharge: 'Nurse Williams',
        status: 'ACTIVE'
      },
      {
        id: '3',
        name: 'Maternity Ward',
        capacity: 15,
        currentOccupancy: 12,
        type: 'Maternity',
        floor: '3rd Floor',
        nurseInCharge: 'Nurse Davis',
        status: 'ACTIVE'
      }
    ])
  }, [])

  const filteredWards = wards.filter(ward => {
    const matchesSearch = ward.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ward.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || ward.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getOccupancyStatus = (current: number, capacity: number) => {
    const percentage = (current / capacity) * 100
    if (percentage >= 90) return { color: 'bg-red-100 text-red-800', status: 'Full' }
    if (percentage >= 70) return { color: 'bg-yellow-100 text-yellow-800', status: 'High Occupancy' }
    return { color: 'bg-green-100 text-green-800', status: 'Available' }
  }

  const totalBeds = wards.reduce((sum, ward) => sum + ward.capacity, 0)
  const occupiedBeds = wards.reduce((sum, ward) => sum + ward.currentOccupancy, 0)
  const availableBeds = totalBeds - occupiedBeds

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Ward Management</h1>
          <p className="text-gray-600">Manage hospital wards and bed allocation</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Ward
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Beds</p>
                <p className="text-2xl font-bold text-blue-600">{totalBeds}</p>
              </div>
              <Bed className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Occupied Beds</p>
                <p className="text-2xl font-bold text-red-600">{occupiedBeds}</p>
              </div>
              <Users className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Available Beds</p>
                <p className="text-2xl font-bold text-green-600">{availableBeds}</p>
              </div>
              <Bed className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search wards..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
                <SelectItem value="CLOSED">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Wards List */}
      <div className="grid gap-4">
        {filteredWards.map((ward) => {
          const occupancyPercentage = (ward.currentOccupancy / ward.capacity) * 100
          const occupancyStatus = getOccupancyStatus(ward.currentOccupancy, ward.capacity)
          
          return (
            <Card key={ward.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Bed className="w-5 h-5 text-blue-500" />
                    <span className="font-semibold text-lg">{ward.name}</span>
                    <Badge className={occupancyStatus.color}>
                      {occupancyStatus.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin className="w-4 h-4" />
                    {ward.floor}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="font-medium">Nurse In Charge:</span>
                      <span>{ward.nurseInCharge}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Type:</span>
                      <span>{ward.type}</span>
                    </div>
                  </div>
                  <div>
                    <div className="mb-2">
                      <span className="font-medium">Bed Occupancy:</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${occupancyPercentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">
                          {ward.currentOccupancy}/{ward.capacity}
                        </span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      {occupancyPercentage.toFixed(1)}% occupied
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{ward.capacity}</div>
                    <div className="text-sm text-gray-600">Total Beds</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{ward.currentOccupancy}</div>
                    <div className="text-sm text-gray-600">Occupied</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{ward.capacity - ward.currentOccupancy}</div>
                    <div className="text-sm text-gray-600">Available</div>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm">View Patients</Button>
                  <Button variant="outline" size="sm">Manage Beds</Button>
                  <Button variant="outline" size="sm">Edit Ward</Button>
                  <Button variant="outline" size="sm">View Schedule</Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Add Ward Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add Ward</CardTitle>
              <CardDescription>Add new ward to the hospital</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Ward Name</Label>
                <Input id="name" placeholder="Enter ward name" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="capacity">Capacity</Label>
                  <Input id="capacity" type="number" placeholder="20" />
                </div>
                <div>
                  <Label htmlFor="currentOccupancy">Current Occupancy</Label>
                  <Input id="currentOccupancy" type="number" placeholder="0" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Ward Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="General">General</SelectItem>
                      <SelectItem value="ICU">Intensive Care</SelectItem>
                      <SelectItem value="Maternity">Maternity</SelectItem>
                      <SelectItem value="Pediatric">Pediatric</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="floor">Floor</Label>
                  <Input id="floor" placeholder="e.g., 1st Floor" />
                </div>
              </div>
              
              <div>
                <Label htmlFor="nurseInCharge">Nurse In Charge</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select nurse" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Nurse Johnson</SelectItem>
                    <SelectItem value="2">Nurse Williams</SelectItem>
                    <SelectItem value="3">Nurse Davis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={() => setShowAddForm(false)} className="flex-1">
                  Add Ward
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