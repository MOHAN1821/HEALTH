'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Package, Plus, Search, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react'

interface Medicine {
  id: string
  name: string
  description: string
  stock: number
  price: number
  manufacturer: string
  expiryDate: string
  category: string
}

export default function MedicineInventoryPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  useEffect(() => {
    // Mock data - replace with API call
    setMedicines([
      {
        id: '1',
        name: 'Paracetamol',
        description: 'Pain reliever and fever reducer',
        stock: 150,
        price: 5.99,
        manufacturer: 'PharmaCorp',
        expiryDate: '2025-12-31',
        category: 'Analgesic'
      },
      {
        id: '2',
        name: 'Amoxicillin',
        description: 'Antibiotic for bacterial infections',
        stock: 25,
        price: 12.99,
        manufacturer: 'MediTech',
        expiryDate: '2024-06-30',
        category: 'Antibiotic'
      },
      {
        id: '3',
        name: 'Lisinopril',
        description: 'ACE inhibitor for hypertension',
        stock: 8,
        price: 15.99,
        manufacturer: 'CardioCare',
        expiryDate: '2024-03-15',
        category: 'Cardiovascular'
      }
    ])
  }, [])

  const filteredMedicines = medicines.filter(medicine => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         medicine.manufacturer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || medicine.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const getStockStatus = (stock: number) => {
    if (stock <= 10) return { color: 'bg-red-100 text-red-800', status: 'Low Stock' }
    if (stock <= 50) return { color: 'bg-yellow-100 text-yellow-800', status: 'Medium Stock' }
    return { color: 'bg-green-100 text-green-800', status: 'In Stock' }
  }

  const getExpiryStatus = (expiryDate: string) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const monthsUntilExpiry = (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30)
    
    if (monthsUntilExpiry <= 3) return { color: 'bg-red-100 text-red-800', status: 'Expiring Soon' }
    if (monthsUntilExpiry <= 6) return { color: 'bg-yellow-100 text-yellow-800', status: 'Check Expiry' }
    return { color: 'bg-green-100 text-green-800', status: 'Fresh' }
  }

  const totalValue = medicines.reduce((sum, med) => sum + (med.stock * med.price), 0)
  const lowStockItems = medicines.filter(med => med.stock <= 10).length
  const expiringItems = medicines.filter(med => {
    const today = new Date()
    const expiry = new Date(med.expiryDate)
    const monthsUntilExpiry = (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30)
    return monthsUntilExpiry <= 3
  }).length

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Medicine Inventory</h1>
          <p className="text-gray-600">Manage pharmacy inventory and stock</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Medicine
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-green-600">${totalValue.toFixed(2)}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Low Stock Items</p>
                <p className="text-2xl font-bold text-red-600">{lowStockItems}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Expiring Soon</p>
                <p className="text-2xl font-bold text-yellow-600">{expiringItems}</p>
              </div>
              <Package className="w-8 h-8 text-yellow-500" />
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
                  placeholder="Search medicines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Analgesic">Analgesic</SelectItem>
                <SelectItem value="Antibiotic">Antibiotic</SelectItem>
                <SelectItem value="Cardiovascular">Cardiovascular</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Medicines List */}
      <div className="grid gap-4">
        {filteredMedicines.map((medicine) => (
          <Card key={medicine.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold text-lg">{medicine.name}</span>
                  <Badge className={getStockStatus(medicine.stock).color}>
                    {getStockStatus(medicine.stock).status}
                  </Badge>
                  <Badge className={getExpiryStatus(medicine.expiryDate).color}>
                    {getExpiryStatus(medicine.expiryDate).status}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">${medicine.price}</div>
                  <div className="text-sm text-gray-500">per unit</div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Description</div>
                  <div className="text-sm">{medicine.description}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Manufacturer</div>
                  <div className="text-sm">{medicine.manufacturer}</div>
                  <div className="text-sm text-gray-600 mt-2">Category</div>
                  <div className="text-sm">{medicine.category}</div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{medicine.stock}</div>
                  <div className="text-sm text-gray-600">Units in Stock</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">${(medicine.stock * medicine.price).toFixed(2)}</div>
                  <div className="text-sm text-gray-600">Total Value</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-purple-600">{medicine.expiryDate}</div>
                  <div className="text-sm text-gray-600">Expiry Date</div>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="outline" size="sm">Update Stock</Button>
                <Button variant="outline" size="sm">Order More</Button>
                <Button variant="outline" size="sm">View History</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Medicine Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add Medicine</CardTitle>
              <CardDescription>Add new medicine to inventory</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Medicine Name</Label>
                <Input id="name" placeholder="Enter medicine name" />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Input id="description" placeholder="Enter description" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="stock">Stock Quantity</Label>
                  <Input id="stock" type="number" placeholder="0" />
                </div>
                <div>
                  <Label htmlFor="price">Price per Unit</Label>
                  <Input id="price" type="number" step="0.01" placeholder="0.00" />
                </div>
              </div>
              
              <div>
                <Label htmlFor="manufacturer">Manufacturer</Label>
                <Input id="manufacturer" placeholder="Enter manufacturer" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Analgesic">Analgesic</SelectItem>
                      <SelectItem value="Antibiotic">Antibiotic</SelectItem>
                      <SelectItem value="Cardiovascular">Cardiovascular</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="expiryDate">Expiry Date</Label>
                  <Input id="expiryDate" type="date" />
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={() => setShowAddForm(false)} className="flex-1">
                  Add Medicine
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