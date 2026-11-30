# EduPort ERP — SRGI Edition 🎓🏛️

> **Official Campus Enterprise Resource Planning & Academic Governance Suite**  
> Custom built for **SR Group of Institutions (SRGI), Jhansi** (AKTU College Code: 133).  
> Designed with the official SRGI Brand Identity: **Navy Blue (`#1A3B8B`)**, **SRGI Orange (`#E8501D`)**, subtle background crest watermark, and adaptive Light/Dark mode.

---

## 🚀 Quick Start & Local Run

### 1. Install & Build
```bash
npm install
npm run build
npm start
```

### 2. Access Localhost
Open your browser and navigate to:
```
http://localhost:5000
```

---

## 👥 Authentication & Role-Based Access Control (RBAC)

The system features a **clean, secure unified login panel** with 4 dedicated user roles:

### 🎓 Student Login (All 58 Students of CSE-3A)
* **Class**: B.Tech Computer Science & Engineering (2nd Year, 3rd Semester, Section 3A)
* **Identifier**: 13-digit University Roll Number (e.g. `2404850100002` through `2404850100194`)
* **Password**: University Roll Number (Default is Roll Number)

#### Sample Student Accounts from Class Roster:
* Student #1: **Aayush Kumar** — Roll: `2404850100002` | Pass: `2404850100002`
* Student #2: **Abhay Pratap Singh** — Roll: `2404850100004` | Pass: `2404850100004`
* Student #25: **Karthik Rastogi** — Roll: `2404850100087` | Pass: `2404850100087`
* Student #35: **Niharika Sahu** — Roll: `2404850100109` | Pass: `2404850100109`
* Student #58: **Vikas Mishra** — Roll: `2404850100194` | Pass: `2404850100194`

### 👨‍🏫 Faculty, 📋 Coordinator & 🏛️ HOD Logins (All Departments)
Staff across all engineering departments can log in using their official college credentials:

| Department | Faculty ID | Coordinator ID | HOD ID | Password |
|:---|:---|:---|:---|:---|
| **Computer Science (CSE)** | `FAC-SRGI-1042` / `FAC-CSE-101` | `COORD-SRGI-2005` / `COORD-CSE-201` | `HOD-SRGI-001` / `HOD-CSE-001` | ID or `admin` |
| **Mechanical Engg (ME)** | `FAC-ME-101` | `COORD-ME-201` | `HOD-ME-001` | ID or `admin` |
| **Civil Engg (CE)** | `FAC-CE-101` | `COORD-CE-201` | `HOD-CE-001` | ID or `admin` |
| **Electronics & Comm (ECE)** | `FAC-ECE-101` | `COORD-ECE-201` | `HOD-ECE-001` | ID or `admin` |
| **Electrical Engg (EE)** | `FAC-EE-101` | `COORD-EE-201` | `HOD-EE-001` | ID or `admin` |
| **Information Tech (IT)** | `FAC-IT-101` | `COORD-IT-201` | `HOD-IT-001` | ID or `admin` |

---

## 🎨 Feature Overview

### 🎓 1. Student Portal
* **Dynamic Student Dashboard**: Profile card with roll number, branch, semester, verified LinkedIn link, attendance overview, and exam summaries.
* **Attendance System**: Live gauge against 75% threshold, subject meters, daily lecture log, and **Printable Monthly PDF Report**.
* **Instant Absent Alert Engine**: Automated deep-linked parent WhatsApp dispatch notifications.
* **Academics & AKTU One View**: Live AKTU transcript renderer with SGPA, credits, and Sessional (/30) + PUT (/70) scorecards.
* **Categorized Fee Ledger**: 3-head fee accounts (College Academic, Bus, Hostel/Mess) with UPI QR scan-to-pay and crypto-receipt tokens (`SRGI-TXN-...`).
* **Cafeteria Pre-Booking**: Food court & canteen order placement with Dine-In vs Express Takeaway modes and unique pickup tokens (`SRGI-TK-XXXX`).
* **Digital Document Vault**: File storage powered by `multer` supporting in-app preview and download.
* **Campus Timetable**: 09:00 AM – 04:30 PM schedule covering 7 daily lecture periods and break times.
* **Student Technical Blogs**: Editorial submission and verification pipeline.
* **Grievance Portal**: Category ticket lodging and status tracking (`TCK-XXXX`).
* **Alumni Network & Upskilling**: Searchable alumni directory and live campus hackathon / certification registrations.
* **Faculty Directory**: Contact cards with cabin numbers and 1-on-1 appointment reservation booking.

### 👨‍🏫 2. Faculty Portal
* **Attendance Engine**: 3-state roster toggles (Present / Absent / Leave) for all 58 students of CSE-3A.
* **Automated WhatsApp Alerts**: Generates instant parent notification links when a student is marked absent.
* **Assignments & Grading Desk**: Create assignments and evaluate student submissions.
* **Delivery Registers & Leave Applications**: Lecture logs and direct leave routing to HOD.

### 📋 3. Coordinator Portal
* **Section Command Center**: Live attendance monitoring across the section.
* **Marks Entry Panel**: Centralized entry of Sessional (/30) and PUT (/70) exam scores for all 58 students.
* **Blog & Grievance Moderation**: Review and approve student blogs and resolve student grievances.

### 🏛️ 4. Head of Department (HOD) Portal
* **Examination Marks Verification & Formal Locking**: Normalizes internal 20 marks:
  $$\text{Internal Marks} = \left(\frac{\text{Sessional}}{30} \times 10\right) + \left(\frac{\text{PUT}}{70} \times 5\right) + \text{Attendance (5)}$$
  and freezes data for University Controller of Examinations (COE) submission.
* **Student Financial Ledger Audit**: Department-wide fee tracking across all 58 students.
* **Dynamic Timetable Management**: Live substitutions and room shifting with student alerts.
* **Leave Sanction Queue**: 1-click Approve/Reject decision controls.

---

## ☁️ Live Cloud Deployment Guide

### Deploying to Render.com (Recommended Free Cloud Host)
1. Go to [dashboard.render.com](https://dashboard.render.com) and click **New +** $\rightarrow$ **Web Service**.
2. Connect your GitHub repository: `https://github.com/akart8318-ui/StudentErpp.git`.
3. Set the following settings:
   * **Environment**: `Node`
   * **Build Command**: `npm run build`
   * **Start Command**: `npm start`
4. Click **Deploy Web Service**. Render will build and host your application with free HTTPS!

### Deploying to Railway.app
1. Go to [railway.app](https://railway.app) $\rightarrow$ **New Project** $\rightarrow$ **Deploy from GitHub repo**.
2. Select `StudentErpp`.
3. Railway automatically detects `npm run build` and `npm start` from `package.json` and provisions a live URL.

### Deploying to Linux VPS (Ubuntu / AWS / DigitalOcean)
```bash
git clone https://github.com/akart8318-ui/StudentErpp.git
cd StudentErpp
npm install
npm run build
pm2 start server/server.js --name "eduport-erp"
```

---

## 📄 License
Affiliated to **Dr. A.P.J. Abdul Kalam Technical University (AKTU Code 133)**  
SR Group of Institutions, Jhansi. All rights reserved.
