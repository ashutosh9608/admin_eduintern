# Admin EduIntern (React Native Android Application)

Cloned & extracted exclusively for the **Admin Role** from `F:\ShivamComp\eduintern.in\eduintern`.
All pages, data sets, payloads, and API endpoints are 100% matched with the original admin portal.

---

## 🚀 Features & Admin Modules

### 1. Admin Authentication (`/(auth)/login`)
- **Restricted Admin Portal Access** with security verification banners.
- **Endpoint**: `POST /api/admin/login`
- **Payload**: `{ email: string, password: string }`
- **Response**: Stores JWT token in `AsyncStorage` (`token`, `eduintern_token`), decodes `sub`, `name`, `role`, and grants full administrator access.

### 2. Admin Dashboard (`/(app)/dashboard`)
- **Endpoint**: `GET /api/admin/stats?session=...&dateRange=...`
- **Summary Stat Cards**:
  - Total Students, Paid Students, Unpaid Students
  - Total Revenue (₹), Razorpay Revenue, Cash Revenue
  - Daily Registrations, Daily Paid, Daily Revenue
  - Last 7 Days, 30 Days, 1 Year comparisons
- **Interactive Academic Session Selector** (dynamic sessions + "All Sessions")
- **Date Range Selector** (`7d`, `30d`, `1y`, `all`)
- **Activity & Trends Chart** (Registrations, Payments & Daily Revenue)
- **Payment Method Distribution** (Razorpay vs Cash breakdown)
- **University Distribution** (Student counts, revenue volume)
- **College Distribution** (Student volume by institution)
- **Agent Network Overview** (Active agents, referrals, paid referrals, total commission)

### 3. Students Management (`/(app)/students`)
- **Endpoints**:
  - `GET /api/admin/students` (supports pagination, search, sorting, multi-filters)
  - `GET /api/admin/students/filter-options`
  - `GET /api/admin/students/[id]`
  - `PUT /api/admin/students/[id]` (updates personal, academic, internship, and password fields)
  - `DELETE /api/admin/students/[id]`
  - `PUT /api/admin/students/[id]/assessment` (updates exam topic, score, grade, and pass/fail certificate trigger)
  - `PUT /api/admin/students/[id]/topic` (updates topic progress record)
  - `DELETE /api/admin/students/[id]/topic` (removes topic progress record)
  - `POST /api/admin/students/bulk-documents` (bulk download modal for certificates, marksheets, attendance, acceptance letters, consent letters, cover pages)
- **Comprehensive Multi-Filter System**:
  - Payment status (`paid`, `unpaid`)
  - Certificate status (`issued`, `not-issued`)
  - Test result status (`pass`, `fail`)
  - Gender (`Male`, `Female`, `Other`)
  - Dynamic colleges, universities, sessions, topics
- **Interactive Modals**:
  - Student Details Modal (complete view of academic & internship profile)
  - Edit Student Modal (full editing capabilities)
  - Update Assessment Modal (score, grade, pass status)
  - Manage Topic Progress Modal (edit or delete topic progress)
  - Filter Drawer Modal
  - Bulk Document Generation Modal

### 4. Faculty Management (`/(app)/faculty`)
- **Endpoints**:
  - `GET /api/admin/faculty`
  - `POST /api/admin/faculty` (payload: `{ fullName, email, contactNumber, assignedTopic, password }`)
  - `PUT /api/admin/faculty/[id]` (payload: `{ fullName, email, contactNumber, assignedTopic, password, isActive }`)
  - `DELETE /api/admin/faculty/[id]`
- **Features**:
  - Search faculty by name, email, contact, topic
  - View Classes shortcut (navigates directly to classes filtered by faculty's assigned topic)
  - Create Faculty Modal with topic selector from all 18 LMS topics
  - Edit Faculty Modal
  - Delete Faculty confirmation dialog

### 5. Agents Management (`/(app)/agents`)
- **Endpoints**:
  - `GET /api/admin/agents`
  - `POST /api/admin/agents` (payload: `{ fullName, email, contactNumber, agentCode, commissionRate, password }`)
  - `PUT /api/admin/agents/[id]` (payload: `{ fullName, email, contactNumber, commissionRate, isActive, agentCode }`)
  - `DELETE /api/admin/agents/[id]`
- **Features**:
  - Network overview metrics: Total Agents, Total Referrals, Paid Referrals, Total Commission Earned
  - Search agents by name, email, or agent referral code
  - Create Agent Modal
  - Edit Agent Details Modal
  - Edit Agent Code Modal (updates unique referral code)
  - Activate / Deactivate status toggle
  - Delete Agent confirmation dialog

### 6. Classes & Sessions Management (`/(app)/classes`)
- **Endpoints**:
  - `GET /api/videos` or `GET /api/videos?topic=...`
  - `POST /api/videos` (payload: `{ title, description, youtubeUrl, topic, isLive }`)
  - `PUT /api/videos/[id]` (payload: `{ title, description, youtubeUrl, topic, isLive }`)
  - `DELETE /api/videos/[id]`
- **Features**:
  - Multi-topic batch class creation (allows selecting multiple topics or "Select All" with one click)
  - YouTube Video ID extraction and automatic HD thumbnail preview
  - Live Class toggle (Go Live / End Live status)
  - Edit Session Modal
  - Delete Session confirmation dialog
  - Filter by Topic horizontal chips bar

### 7. Cash Payments Management (`/(app)/cash-payments`)
- **Endpoints**:
  - `GET /api/payments/cash-payments`
  - `POST /api/payments/approve-cash-payment`
    - Approve payload: `{ studentId: string, action: "approve" }`
    - Reject payload: `{ studentId: string, action: "reject", rejectionReason: string }`
- **Features**:
  - Stats bar: Total submissions, Pending count, Approved count, Volume in ₹
  - Filter tabs: All Payments, Pending, Approved
  - Single-click Approve action (creates Payment ID for student)
  - Reject Modal (requires admin to enter reason for student audit)

### 8. Admin Profile & System Settings (`/(app)/profile`)
- Admin user details (Full Name, Email, Role: Admin, ID)
- System & API Endpoint details (`BASE_URL`)
- Appearance preference (Dark / Light mode toggle)
- Secure Sign Out button

---

## 🛠 Tech Stack

- **Framework**: React Native with Expo SDK 55
- **Routing**: Expo Router (file-based navigation with `(app)` and `(auth)`)
- **State Management**: Redux Toolkit & RTK Query
- **Network / API**: Axios instance with automatic token interceptors and cookie persistence
- **Storage**: `@react-native-async-storage/async-storage`
- **Icons**: `lucide-react-native` (Adhering strictly to repository guidelines - NO `Sparkles` icon)
- **Theme**: Light & Dark mode support with royal purple / indigo admin brand accents

---

## 📱 Running the Project

```bash
# 1. Start the Expo development server
cmd /c npm start

# 2. Run on Android device or emulator
cmd /c npm run android

# 3. Run in Web mode for testing
cmd /c npm run web
```

