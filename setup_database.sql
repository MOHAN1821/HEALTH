-- Hospital Management System - SQL Setup Script
-- This script creates all necessary tables for the hospital management system

-- Enable foreign key constraints
PRAGMA foreign_keys = ON;

-- Users table - Stores all user types with role-based access
CREATE TABLE IF NOT EXISTS users (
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

-- Patient records table - Stores doctor-patient interactions
CREATE TABLE IF NOT EXISTS patient_records (
    id TEXT PRIMARY KEY,
    patientId TEXT NOT NULL,
    doctorId TEXT NOT NULL,
    diagnosis TEXT NOT NULL,
    symptoms TEXT,
    treatment TEXT,
    notes TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patientId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctorId) REFERENCES users(id) ON DELETE CASCADE
);

-- Appointments table - Manages patient-doctor appointments
CREATE TABLE IF NOT EXISTS appointments (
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
    FOREIGN KEY (patientId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctorId) REFERENCES users(id) ON DELETE CASCADE
);

-- Prescriptions table - Stores medication prescriptions
CREATE TABLE IF NOT EXISTS prescriptions (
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
    FOREIGN KEY (patientId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctorId) REFERENCES users(id) ON DELETE CASCADE
);

-- Medical history table - Stores patient medical history
CREATE TABLE IF NOT EXISTS medical_histories (
    id TEXT PRIMARY KEY,
    patientId TEXT NOT NULL,
    condition TEXT NOT NULL,
    diagnosisDate DATETIME,
    treatment TEXT,
    status TEXT,
    notes TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patientId) REFERENCES users(id) ON DELETE CASCADE
);

-- Lab reports table - Stores laboratory test results
CREATE TABLE IF NOT EXISTS lab_reports (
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
    FOREIGN KEY (patientId) REFERENCES users(id) ON DELETE CASCADE
);

-- Vital records table - Stores patient vital signs
CREATE TABLE IF NOT EXISTS vital_records (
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
    FOREIGN KEY (patientId) REFERENCES users(id) ON DELETE CASCADE
);

-- Medicine inventory table - Tracks medicine stock
CREATE TABLE IF NOT EXISTS medicines (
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

-- Ward management table - Manages hospital wards
CREATE TABLE IF NOT EXISTS wards (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    capacity INTEGER NOT NULL,
    currentOccupancy INTEGER DEFAULT 0,
    type TEXT,
    floor TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_appointments_patientId ON appointments(patientId);
CREATE INDEX IF NOT EXISTS idx_appointments_doctorId ON appointments(doctorId);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(date);
CREATE INDEX IF NOT EXISTS idx_prescriptions_patientId ON prescriptions(patientId);
CREATE INDEX IF NOT EXISTS idx_prescriptions_doctorId ON prescriptions(doctorId);
CREATE INDEX IF NOT EXISTS idx_patient_records_patientId ON patient_records(patientId);
CREATE INDEX IF NOT EXISTS idx_patient_records_doctorId ON patient_records(doctorId);
CREATE INDEX IF NOT EXISTS idx_medical_histories_patientId ON medical_histories(patientId);
CREATE INDEX IF NOT EXISTS idx_lab_reports_patientId ON lab_reports(patientId);
CREATE INDEX IF NOT EXISTS idx_vital_records_patientId ON vital_records(patientId);

-- Insert sample data (optional)
-- Note: Passwords should be hashed in production
INSERT OR IGNORE INTO users (id, email, password, name, role, phone, dateOfBirth, gender, bloodGroup) VALUES
('patient_1', 'patient@hospital.com', '$2a$10$hashed_password_here', 'John Doe', 'PATIENT', '+1234567890', '1980-01-01', 'Male', 'O+'),
('doctor_1', 'doctor@hospital.com', '$2a$10$hashed_password_here', 'Dr. Sarah Smith', 'DOCTOR', '+1234567891', NULL, NULL, NULL),
('nurse_1', 'nurse@hospital.com', '$2a$10$hashed_password_here', 'Emily Johnson', 'NURSE', '+1234567892', NULL, NULL, NULL),
('admin_1', 'admin@hospital.com', '$2a$10$hashed_password_here', 'Admin User', 'ADMIN', '+1234567893', NULL, NULL, NULL),
('lab_1', 'lab@hospital.com', '$2a$10$hashed_password_here', 'Lab Technician', 'LAB_TECHNICIAN', '+1234567894', NULL, NULL, NULL),
('pharmacist_1', 'pharmacist@hospital.com', '$2a$10$hashed_password_here', 'Pharmacist', 'PHARMACIST', '+1234567895', NULL, NULL, NULL);

-- Insert sample medicines
INSERT OR IGNORE INTO medicines (id, name, description, stock, price, manufacturer) VALUES
('med_1', 'Paracetamol', 'Pain reliever and fever reducer', 100, 5.99, 'Pharma Corp'),
('med_2', 'Amoxicillin', 'Antibiotic for bacterial infections', 50, 12.99, 'MediTech'),
('med_3', 'Ibuprofen', 'Anti-inflammatory medication', 75, 8.99, 'HealthPlus'),
('med_4', 'Aspirin', 'Blood thinner and pain reliever', 80, 4.99, 'Generic Labs'),
('med_5', 'Vitamin D', 'Dietary supplement', 200, 9.99, 'Nature Health');

-- Insert sample wards
INSERT OR IGNORE INTO wards (id, name, capacity, currentOccupancy, type, floor) VALUES
('ward_1', 'General Ward A', 20, 12, 'General', '1'),
('ward_2', 'General Ward B', 20, 8, 'General', '1'),
('ward_3', 'ICU', 10, 7, 'Intensive Care', '2'),
('ward_4', 'Maternity Ward', 15, 9, 'Maternity', '3'),
('ward_5', 'Pediatric Ward', 12, 5, 'Pediatric', '3');

-- Create triggers for automatic timestamp updates
CREATE TRIGGER IF NOT EXISTS update_users_timestamp 
    AFTER UPDATE ON users
    FOR EACH ROW
    BEGIN
        UPDATE users SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_patient_records_timestamp 
    AFTER UPDATE ON patient_records
    FOR EACH ROW
    BEGIN
        UPDATE patient_records SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_appointments_timestamp 
    AFTER UPDATE ON appointments
    FOR EACH ROW
    BEGIN
        UPDATE appointments SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_prescriptions_timestamp 
    AFTER UPDATE ON prescriptions
    FOR EACH ROW
    BEGIN
        UPDATE prescriptions SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_medical_histories_timestamp 
    AFTER UPDATE ON medical_histories
    FOR EACH ROW
    BEGIN
        UPDATE medical_histories SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_lab_reports_timestamp 
    AFTER UPDATE ON lab_reports
    FOR EACH ROW
    BEGIN
        UPDATE lab_reports SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_vital_records_timestamp 
    AFTER UPDATE ON vital_records
    FOR EACH ROW
    BEGIN
        UPDATE vital_records SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_medicines_timestamp 
    AFTER UPDATE ON medicines
    FOR EACH ROW
    BEGIN
        UPDATE medicines SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_wards_timestamp 
    AFTER UPDATE ON wards
    FOR EACH ROW
    BEGIN
        UPDATE wards SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

-- Sample queries for testing

-- Get all patients
-- SELECT * FROM users WHERE role = 'PATIENT';

-- Get all doctors
-- SELECT * FROM users WHERE role = 'DOCTOR';

-- Get appointments for a specific patient
-- SELECT * FROM appointments WHERE patientId = 'patient_1';

-- Get prescriptions for a specific patient
-- SELECT * FROM prescriptions WHERE patientId = 'patient_1';

-- Get medical history for a specific patient
-- SELECT * FROM medical_histories WHERE patientId = 'patient_1';

-- Get lab reports for a specific patient
-- SELECT * FROM lab_reports WHERE patientId = 'patient_1';

-- Get vital records for a specific patient
-- SELECT * FROM vital_records WHERE patientId = 'patient_1';

-- Get all medicines with low stock
-- SELECT * FROM medicines WHERE stock < 20;

-- Get all wards with available beds
-- SELECT * FROM wards WHERE currentOccupancy < capacity;

-- Get appointments for today
-- SELECT * FROM appointments WHERE date = DATE('now');

-- Get pending lab reports
-- SELECT * FROM lab_reports WHERE status = 'PENDING';

-- Get prescriptions by a specific doctor
-- SELECT * FROM prescriptions WHERE doctorId = 'doctor_1';