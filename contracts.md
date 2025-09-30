# API Contracts - RSUD dr Abdul Rivai Website

## Backend Implementation Plan

### 1. Database Models

#### Doctors Collection
```javascript
{
  _id: ObjectId,
  name: String,
  specialty: String,
  education: String,
  experience: String,
  schedule: [
    { day: String, time: String }
  ],
  photo: String,
  phone: String,
  email: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### Services Collection
```javascript
{
  _id: ObjectId,
  category: String,
  name: String,
  description: String,
  icon: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### Appointments Collection
```javascript
{
  _id: ObjectId,
  patientName: String,
  patientPhone: String,
  patientEmail: String,
  patientAddress: String,
  birthDate: Date,
  gender: String,
  doctorId: ObjectId,
  appointmentDate: Date,
  timeSlot: String,
  complaints: String,
  paymentMethod: String,
  status: String, // 'pending', 'confirmed', 'completed', 'cancelled'
  createdAt: Date,
  updatedAt: Date
}
```

#### Beds Collection
```javascript
{
  _id: ObjectId,
  roomNumber: String,
  roomType: String, // 'VIP', 'Kelas I', 'Kelas II', 'Kelas III'
  bedNumber: String,
  status: String, // 'available', 'occupied', 'maintenance', 'cleaning'
  patientName: String, // if occupied
  patientId: String, // if occupied
  admissionDate: Date, // if occupied
  estimatedDischarge: Date, // if occupied
  price: Number,
  features: [String],
  department: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### Hospital Info Collection
```javascript
{
  _id: ObjectId,
  name: String,
  tagline: String,
  address: String,
  phone: String,
  emergency: String,
  email: String,
  website: String,
  operationalHours: Object,
  socialMedia: Object,
  updatedAt: Date
}
```

### 2. API Endpoints

#### Admin Authentication
- POST /api/auth/login - Admin login
- POST /api/auth/logout - Admin logout
- GET /api/auth/me - Get current admin info

#### Doctors Management
- GET /api/doctors - Get all doctors (public)
- POST /api/doctors - Create doctor (admin)
- PUT /api/doctors/:id - Update doctor (admin)
- DELETE /api/doctors/:id - Delete doctor (admin)
- GET /api/doctors/:id - Get doctor details

#### Services Management
- GET /api/services - Get all services (public)
- POST /api/services - Create service (admin)
- PUT /api/services/:id - Update service (admin)
- DELETE /api/services/:id - Delete service (admin)

#### Appointments Management
- GET /api/appointments - Get appointments (admin)
- POST /api/appointments - Create appointment (public)
- PUT /api/appointments/:id - Update appointment (admin)
- DELETE /api/appointments/:id - Cancel appointment
- GET /api/appointments/available-slots - Get available time slots

#### Bed Management
- GET /api/beds - Get bed availability (public)
- POST /api/beds - Add new bed (admin)
- PUT /api/beds/:id - Update bed status (admin)
- DELETE /api/beds/:id - Remove bed (admin)
- GET /api/beds/availability - Get real-time bed availability
- POST /api/beds/:id/admit - Admit patient to bed (admin)
- POST /api/beds/:id/discharge - Discharge patient from bed (admin)

#### Hospital Info
- GET /api/hospital-info - Get hospital information
- PUT /api/hospital-info - Update hospital info (admin)

#### Dashboard & Analytics
- GET /api/dashboard/stats - Get dashboard statistics (admin)
- GET /api/dashboard/appointments - Get appointment analytics
- GET /api/dashboard/beds - Get bed occupancy analytics

### 3. Frontend Integration Changes

#### Remove Mock Data
- Remove /src/data/mock.js usage
- Replace with API calls using axios
- Add loading states and error handling

#### Add Admin Panel
- Admin login page
- Dashboard with statistics
- CRUD interfaces for doctors, services, beds
- Appointment management
- Real-time bed status monitoring

#### WCAG Compliance Features
- Proper semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance (4.5:1 minimum)
- Alt texts for images
- Focus management
- Screen reader compatibility
- Skip navigation links
- Accessible forms with proper labels
- Error messages for screen readers

#### Real-time Bed Display
- Live bed availability dashboard
- Real-time updates using polling
- Color-coded bed status
- Filter by room type and department
- Admission/discharge functionality

### 4. Security Implementation
- JWT authentication for admin
- Input validation and sanitization
- Rate limiting
- CORS configuration
- Error handling without sensitive data exposure

### 5. WCAG 2.1 AA Compliance Checklist
- ✅ Semantic HTML elements
- ✅ Proper heading hierarchy (h1-h6)
- ✅ Alt attributes for images
- ✅ Form labels and fieldsets
- ✅ Color contrast ratios
- ✅ Keyboard navigation
- ✅ Focus indicators
- ✅ ARIA attributes
- ✅ Screen reader announcements
- ✅ Accessible error messages
- ✅ Skip links
- ✅ Responsive design
- ✅ Text resizing capability