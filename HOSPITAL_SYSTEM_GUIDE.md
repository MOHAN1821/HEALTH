# Hospital Management System - Complete Setup Guide

## 🏥 System Overview

This is a comprehensive Hospital Management System built with Next.js 15, TypeScript, Prisma ORM, and SQLite database. The system supports multiple user roles with specific functionalities for healthcare management.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation & Setup Commands

```bash
# 1. Install dependencies
npm install

# 2. Set up database schema
npm run db:push

# 3. Seed database with demo users
npx tsx seed.ts

# 4. Start development server
npm run dev
```

## 📊 Database Schema

### Core Tables

#### Users Table
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('PATIENT', 'DOCTOR', 'NURSE', 'ADMIN', 'LAB_TECHNICIAN', 'PHARMACIST')),
  phone TEXT,
  address TEXT,
  dateOfBirth DATETIME,
  gender TEXT,
  bloodGroup TEXT,
  emergencyContact TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### Patient Records Table
```sql
CREATE TABLE patient_records (
  id TEXT PRIMARY KEY,
  patientId TEXT NOT NULL,
  doctorId TEXT NOT NULL,
  diagnosis TEXT NOT NULL,
  symptoms TEXT,
  treatment TEXT,
  notes TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patientId) REFERENCES users(id),
  FOREIGN KEY (doctorId) REFERENCES users(id)
);
```

#### Appointments Table
```sql
CREATE TABLE appointments (
  id TEXT PRIMARY KEY,
  patientId TEXT NOT NULL,
  doctorId TEXT NOT NULL,
  date DATETIME NOT NULL,
  time TEXT NOT NULL,
  status TEXT DEFAULT 'SCHEDULED' CHECK (status IN ('SCHEDULED', 'COMPLETED', 'CANCELLED', 'IN_PROGRESS')),
  reason TEXT,
  notes TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patientId) REFERENCES users(id),
  FOREIGN KEY (doctorId) REFERENCES users(id)
);
```

#### Prescriptions Table
```sql
CREATE TABLE prescriptions (
  id TEXT PRIMARY KEY,
  patientId TEXT NOT NULL,
  doctorId TEXT NOT NULL,
  medication TEXT NOT NULL,
  dosage TEXT NOT NULL,
  frequency TEXT NOT NULL,
  duration TEXT NOT NULL,
  instructions TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patientId) REFERENCES users(id),
  FOREIGN KEY (doctorId) REFERENCES users(id)
);
```

#### Medical History Table
```sql
CREATE TABLE medical_histories (
  id TEXT PRIMARY KEY,
  patientId TEXT NOT NULL,
  condition TEXT NOT NULL,
  diagnosisDate DATETIME,
  treatment TEXT,
  status TEXT,
  notes TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patientId) REFERENCES users(id)
);
```

#### Lab Reports Table
```sql
CREATE TABLE lab_reports (
  id TEXT PRIMARY KEY,
  patientId TEXT NOT NULL,
  testName TEXT NOT NULL,
  result TEXT NOT NULL,
  normalRange TEXT,
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'COMPLETED', 'CANCELLED')),
  technicianId TEXT,
  notes TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patientId) REFERENCES users(id)
);
```

#### Vital Records Table
```sql
CREATE TABLE vital_records (
  id TEXT PRIMARY KEY,
  patientId TEXT NOT NULL,
  nurseId TEXT,
  temperature REAL,
  bloodPressure TEXT,
  heartRate INTEGER,
  weight REAL,
  height REAL,
  oxygenSaturation INTEGER,
  notes TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patientId) REFERENCES users(id)
);
```

#### Medicine Inventory Table
```sql
CREATE TABLE medicines (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  stock INTEGER DEFAULT 0,
  price REAL,
  manufacturer TEXT,
  expiryDate DATETIME,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### Ward Management Table
```sql
CREATE TABLE wards (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  currentOccupancy INTEGER DEFAULT 0,
  type TEXT,
  floor TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 👥 User Roles & Permissions

### 1. Patients
- **Email**: patient@hospital.com
- **Password**: password123
- **Features**:
  - View medical history
  - Access prescriptions and lab reports
  - Book appointments
  - Update personal information

### 2. Doctors / Healthcare Providers
- **Email**: doctor@hospital.com
- **Password**: password123
- **Features**:
  - Update patient records
  - Add diagnosis and prescriptions
  - Review patient history
  - Monitor ongoing treatments

### 3. Nurses / Medical Staff
- **Email**: nurse@hospital.com
- **Password**: password123
- **Features**:
  - Assist doctors in updating records
  - Monitor patient vitals
  - Manage ward/bed information

### 4. Admin / Hospital Administrator
- **Email**: admin@hospital.com
- **Password**: password123
- **Features**:
  - Add/remove doctors & staff
  - Manage user accounts
  - Maintain system security & permissions

### 5. Lab Technicians
- **Email**: lab@hospital.com
- **Password**: password123
- **Features**:
  - Upload lab test results
  - Manage test reports for patients

### 6. Pharmacists
- **Email**: pharmacist@hospital.com
- **Password**: password123
- **Features**:
  - Manage prescriptions
  - Dispense medicines
  - Update medicine stock

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login with role-based access

### Patients
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get specific patient details

### Appointments
- `GET /api/appointments` - Get appointments (filtered by patient/doctor)
- `POST /api/appointments` - Create new appointment

### Prescriptions
- `GET /api/prescriptions` - Get prescriptions (filtered by patient/doctor)
- `POST /api/prescriptions` - Create new prescription

### Medical Records
- `GET /api/medical-records` - Get medical history
- `POST /api/medical-records` - Add new medical record

### Lab Reports
- `GET /api/lab-reports` - Get lab reports
- `POST /api/lab-reports` - Upload new lab results

### Vital Records
- `GET /api/vital-records` - Get patient vitals
- `POST /api/vital-records` - Record new vitals

## 🏃‍♂️ Running Commands

### Development
```bash
# Start development server
npm run dev

# Run linting
npm run lint

# Database operations
npm run db:push    # Push schema changes
npm run db:studio  # Open Prisma Studio
npm run db:seed    # Seed database (if configured)
```

### Production Build
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── api/                 # API routes
│   │   ├── auth/
│   │   ├── patients/
│   │   ├── appointments/
│   │   ├── prescriptions/
│   │   └── ...
│   ├── dashboard/           # Dashboard pages
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx            # Login page
├── components/
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── db.ts               # Database connection
│   └── utils.ts
└── hooks/
prisma/
├── schema.prisma            # Database schema
└── ...
```

## 🔐 Security Features

- Password hashing with bcryptjs
- Role-based access control
- Input validation and sanitization
- Protected API routes
- SQL injection prevention with Prisma ORM

## 🎨 UI Features

- Responsive design with Tailwind CSS
- Modern shadcn/ui components
- Role-specific dashboards
- Interactive forms and tables
- Loading states and error handling

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

The application is ready for deployment on:
- Vercel (recommended)
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## 📞 Support

For any issues or questions:
1. Check the console for error messages
2. Verify database connection
3. Ensure all dependencies are installed
4. Check API endpoint responses

---

**Note**: This system uses SQLite for development. For production, consider migrating to PostgreSQL or MySQL for better performance and scalability.