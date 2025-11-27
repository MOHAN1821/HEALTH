import { db } from './src/lib/db'
import bcrypt from 'bcryptjs'

const demoUsers = [
  {
    email: 'patient@hospital.com',
    password: 'password123',
    name: 'John Doe',
    role: 'PATIENT',
    phone: '+1234567890',
    dateOfBirth: new Date('1980-01-01'),
    gender: 'Male',
    bloodGroup: 'O+',
  },
  {
    email: 'doctor@hospital.com',
    password: 'password123',
    name: 'Dr. Sarah Smith',
    role: 'DOCTOR',
    phone: '+1234567891',
  },
  {
    email: 'nurse@hospital.com',
    password: 'password123',
    name: 'Emily Johnson',
    role: 'NURSE',
    phone: '+1234567892',
  },
  {
    email: 'admin@hospital.com',
    password: 'password123',
    name: 'Admin User',
    role: 'ADMIN',
    phone: '+1234567893',
  },
  {
    email: 'lab@hospital.com',
    password: 'password123',
    name: 'Lab Technician',
    role: 'LAB_TECHNICIAN',
    phone: '+1234567894',
  },
  {
    email: 'pharmacist@hospital.com',
    password: 'password123',
    name: 'Pharmacist',
    role: 'PHARMACIST',
    phone: '+1234567895',
  },
]

async function seed() {
  console.log('🌱 Seeding database...')

  for (const user of demoUsers) {
    const hashedPassword = await bcrypt.hash(user.password, 10)
    
    await db.user.upsert({
      where: { email: user.email },
      update: {
        password: hashedPassword,
        name: user.name,
        role: user.role as any,
        phone: user.phone,
        dateOfBirth: user.dateOfBirth,
        gender: user.gender,
        bloodGroup: user.bloodGroup,
      },
      create: {
        ...user,
        password: hashedPassword,
        role: user.role as any,
      },
    })
  }

  console.log('✅ Database seeded successfully!')
}

seed()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })