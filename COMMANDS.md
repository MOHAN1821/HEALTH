# 🏥 Hospital Management System - Quick Commands

## 🚀 Essential Commands

### 1. Initial Setup
```bash
# Install dependencies
npm install

# Install additional required packages
npm install bcryptjs @types/bcryptjs

# Set up database schema
npm run db:push

# Seed database with demo users
npx tsx seed.ts

# Start development server
npm run dev
```

### 2. Database Operations
```bash
# Push schema changes to database
npm run db:push

# Open Prisma Studio (database GUI)
npm run db:studio

# Reset database (WARNING: Deletes all data)
npm run db:reset

# Generate Prisma client
npm run db:generate
```

### 3. Development Commands
```bash
# Start development server
npm run dev

# Run linting
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

### 4. Manual Database Setup (if needed)
```bash
# Run SQL script directly
sqlite3 db/custom.db < setup_database.sql

# Or use sqlite3 command line
sqlite3 db/custom.db
```

## 🔐 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Patient | patient@hospital.com | password123 |
| Doctor | doctor@hospital.com | password123 |
| Nurse | nurse@hospital.com | password123 |
| Admin | admin@hospital.com | password123 |
| Lab Technician | lab@hospital.com | password123 |
| Pharmacist | pharmacist@hospital.com | password123 |

## 📊 Database Schema Summary

### Tables Created:
1. **users** - All user accounts with role-based access
2. **patient_records** - Doctor-patient interaction records
3. **appointments** - Appointment scheduling system
4. **prescriptions** - Medication prescriptions
5. **medical_histories** - Patient medical history
6. **lab_reports** - Laboratory test results
7. **vital_records** - Patient vital signs
8. **medicines** - Medicine inventory management
9. **wards** - Hospital ward management

### User Roles:
- **PATIENT** - View records, book appointments
- **DOCTOR** - Manage patient records, diagnose
- **NURSE** - Monitor vitals, assist doctors
- **ADMIN** - System administration
- **LAB_TECHNICIAN** - Manage lab results
- **PHARMACIST** - Manage prescriptions and inventory

## 🌐 Access Points

### Application URL:
- **Development**: http://localhost:3000
- **Login Page**: http://localhost:3000/
- **Dashboard**: http://localhost:3000/dashboard (after login)

### API Endpoints:
- **Authentication**: POST /api/auth/login
- **Patients**: GET /api/patients
- **Appointments**: GET/POST /api/appointments
- **Prescriptions**: GET/POST /api/prescriptions

## 📁 Important Files

### Configuration:
- `prisma/schema.prisma` - Database schema
- `src/lib/db.ts` - Database connection
- `.env` - Environment variables

### Frontend:
- `src/app/page.tsx` - Login page
- `src/app/dashboard/page.tsx` - Main dashboard
- `src/components/ui/` - UI components

### Backend:
- `src/app/api/` - API routes
- `seed.ts` - Database seeding script

### Documentation:
- `HOSPITAL_SYSTEM_GUIDE.md` - Complete guide
- `setup_database.sql` - SQL setup script

## 🛠️ Troubleshooting

### Common Issues:

1. **Database Connection Error**:
   ```bash
   # Check if database file exists
   ls -la db/
   
   # Re-create database
   npm run db:push
   ```

2. **Login Not Working**:
   ```bash
   # Re-seed database with users
   npx tsx seed.ts
   ```

3. **Port Already in Use**:
   ```bash
   # Kill process on port 3000
   lsof -ti:3000 | xargs kill -9
   
   # Or use different port
   PORT=3001 npm run dev
   ```

4. **Module Not Found**:
   ```bash
   # Install missing dependencies
   npm install
   
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

## 📱 Browser Testing

Test the application in:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🚀 Production Deployment

### Vercel (Recommended):
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Heroku

## 📞 Support

For issues:
1. Check console logs
2. Verify database connection
3. Ensure all dependencies installed
4. Check API endpoint responses

---

**System Status**: ✅ Ready for use
**Database**: ✅ SQLite with Prisma ORM
**Frontend**: ✅ Next.js 15 + TypeScript
**UI**: ✅ Tailwind CSS + shadcn/ui
**Authentication**: ✅ Role-based with bcryptjs