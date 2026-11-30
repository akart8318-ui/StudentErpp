import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'data', 'db.json');

// Default initial state
const defaultData = {
  users: [
    {
      id: "std-1",
      role: "student",
      name: "Aayush Kumar",
      email: "akart8318@gmail.com",
      phone: "+91 83185 05249",
      rollNo: "2404850100002",
      course: "B.Tech",
      branch: "Computer Science & Engineering",
      semester: "5th Semester",
      section: "CSE-A",
      batch: "2024-2028",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
      github: "https://github.com/akart8318-ui",
      linkedin: "https://www.linkedin.com/in/aayush-kumar-7b3b74343",
      guardianPhone: "+91 94534 83732",
      dob: "2007-08-20"
    },
    {
      id: "std-2",
      role: "student",
      name: "Ayushman",
      email: "ayushman2889@gmail.com",
      phone: "+91 94534 83732",
      rollNo: "2404850100066",
      course: "B.Tech",
      branch: "Computer Science & Engineering",
      semester: "5th Semester",
      section: "CSE-A",
      batch: "2024-2028",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      github: "http://github.com/Ayush-hacks01",
      linkedin: "http://linkedin.com/in/ayush-man-012537321",
      guardianPhone: "+91 83185 05249",
      dob: "2006-08-09"
    },
    {
      id: "std-3",
      role: "student",
      name: "Karthik Rastogi",
      email: "akart8318@gmail.com",
      phone: "+91 92192 29598",
      rollNo: "2404850100087",
      course: "B.Tech",
      branch: "Computer Science & Engineering",
      semester: "5th Semester",
      section: "CSE-A",
      batch: "2024-2028",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      github: "https://github.com/infi-karthik14",
      linkedin: "https://www.linkedin.com/in/karthik-rastogi-956bb033a",
      guardianPhone: "+91 83185 05249",
      dob: "2007-06-10"
    },
    {
      id: "std-4",
      role: "student",
      name: "Jahanvi Tripathi",
      email: "tripathi.jahnvi2004@gmail.com",
      phone: "+91 93695 01345",
      rollNo: "2404850100084",
      course: "B.Tech",
      branch: "Computer Science & Engineering",
      semester: "5th Semester",
      section: "CSE-A",
      batch: "2024-2028",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      github: "https://github.com/sneha-singh",
      linkedin: "https://www.linkedin.com/in/jahnvi-tripathi-b0261b291",
      guardianPhone: "+91 92192 29598",
      dob: "2005-11-05"
    },
    {
      id: "fac-1",
      role: "faculty",
      name: "Dr. Amit Verma",
      email: "amit.verma@srgi.ac.in",
      phone: "+91 98234 56789",
      facultyId: "FAC-SRGI-1042",
      designation: "Assistant Professor",
      department: "Computer Science & Engineering",
      cabin: "Block-B, Room 302",
      officeHours: "Mon-Fri: 03:00 PM - 04:30 PM",
      assignedSubject: "Machine Learning (KCS-601)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    },
    {
      id: "coord-1",
      role: "coordinator",
      name: "Prof. Neha Gupta",
      email: "neha.gupta@srgi.ac.in",
      phone: "+91 98345 67890",
      facultyId: "COORD-SRGI-2005",
      designation: "Academic & Exam Coordinator",
      department: "Computer Science & Engineering",
      section: "CSE-A & CSE-B",
      cabin: "Admin Block C-104",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"
    },
    {
      id: "hod-1",
      role: "hod",
      name: "Dr. R. K. Sharma",
      email: "rk.sharma@srgi.ac.in",
      phone: "+91 98111 22334",
      facultyId: "HOD-SRGI-001",
      designation: "Head of Department (CSE)",
      department: "Computer Science & Engineering",
      cabin: "HOD Executive Suite, Main Academic Block",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
    }
  ],

  // Subjects breakdown for 6th Sem CSE
  subjects: [
    { code: "KCS-601", name: "Machine Learning", faculty: "Dr. Amit Verma", credits: 4, room: "LT-201" },
    { code: "KCS-602", name: "Compiler Design", faculty: "Prof. Neha Gupta", credits: 4, room: "LT-202" },
    { code: "KCS-603", name: "Computer Networks", faculty: "Dr. S. K. Singh", credits: 3, room: "LT-201" },
    { code: "KCS-061", name: "Cloud Computing", faculty: "Prof. Rajesh Tiwari", credits: 3, room: "LT-203" },
    { code: "KOE-068", name: "Cyber Security & Laws", faculty: "Dr. Meenakshi Rai", credits: 3, room: "LT-204" },
    { code: "KCS-651", name: "Machine Learning Lab", faculty: "Dr. Amit Verma", credits: 2, room: "AI/ML Lab 3" }
  ],

  // Student Attendance Overview & Subject Stats
  attendanceOverview: {
    studentId: "std-1",
    rollNo: "2101330100045",
    totalLectures: 181,
    attendedLectures: 151,
    overallPercentage: 83.43,
    threshold: 75.0,
    status: "SAFE",
    subjects: [
      { code: "KCS-601", name: "Machine Learning", attended: 32, total: 36, percentage: 88.89, status: "SAFE" },
      { code: "KCS-602", name: "Compiler Design", attended: 28, total: 34, percentage: 82.35, status: "SAFE" },
      { code: "KCS-603", name: "Computer Networks", attended: 29, total: 35, percentage: 82.86, status: "SAFE" },
      { code: "KCS-061", name: "Cloud Computing", attended: 26, total: 32, percentage: 81.25, status: "SAFE" },
      { code: "KOE-068", name: "Cyber Security & Laws", attended: 22, total: 30, percentage: 73.33, status: "WARNING" },
      { code: "KCS-651", name: "Machine Learning Lab", attended: 14, total: 14, percentage: 100.0, status: "SAFE" }
    ]
  },

  // Daily attendance log
  dailyAttendanceLogs: [
    { id: "log-1", date: "2026-10-27", period: "Period 1 (09:00 - 10:00 AM)", subject: "Machine Learning (KCS-601)", faculty: "Dr. Amit Verma", status: "Present", room: "LT-201" },
    { id: "log-2", date: "2026-10-27", period: "Period 2 (10:00 - 11:00 AM)", subject: "Compiler Design (KCS-602)", faculty: "Prof. Neha Gupta", status: "Present", room: "LT-202" },
    { id: "log-3", date: "2026-10-27", period: "Period 3 (11:10 AM - 12:05 PM)", subject: "Computer Networks (KCS-603)", faculty: "Dr. S. K. Singh", status: "Absent", room: "LT-201", alertSent: true },
    { id: "log-4", date: "2026-10-27", period: "Period 4 (12:05 - 01:00 PM)", subject: "Cloud Computing (KCS-061)", faculty: "Prof. Rajesh Tiwari", status: "Present", room: "LT-203" },
    { id: "log-5", date: "2026-10-27", period: "Period 5 (01:50 - 02:40 PM)", subject: "ML Lab (KCS-651)", faculty: "Dr. Amit Verma", status: "Present", room: "AI/ML Lab 3" },
    { id: "log-6", date: "2026-10-26", period: "Period 1 (09:00 - 10:00 AM)", subject: "Cyber Security & Laws (KOE-068)", faculty: "Dr. Meenakshi Rai", status: "Present", room: "LT-204" },
    { id: "log-7", date: "2026-10-26", period: "Period 2 (10:00 - 11:00 AM)", subject: "Machine Learning (KCS-601)", faculty: "Dr. Amit Verma", status: "Present", room: "LT-201" },
    { id: "log-8", date: "2026-10-26", period: "Period 3 (11:10 AM - 12:05 PM)", subject: "Compiler Design (KCS-602)", faculty: "Prof. Neha Gupta", status: "Leave", room: "LT-202", leaveReason: "Medical Approved" }
  ],

  // Absent automated alerts
  absentAlerts: [
    {
      id: "alt-1",
      studentId: "std-1",
      rollNo: "2404850100002",
      studentName: "Aayush Kumar",
      phone: "+91 83185 05249",
      guardianPhone: "+91 94534 83732",
      subject: "Computer Networks (KCS-603)",
      period: "Period 3 (11:10 AM - 12:05 PM)",
      date: "2026-10-27",
      faculty: "Dr. S. K. Singh",
      status: "Dispatched",
      whatsappDeepLink: "https://wa.me/918318505249?text=Dear%20Parent%2C%20Student%20Aarav%20Sharma%20(Roll%3A%202101330100045)%20was%20marked%20ABSENT%20for%20Period%203%20Computer%20Networks%20on%2027-Oct-2026%20at%20SRGI.%20Please%20ensure%20mandatory%2075%25%20attendance.",
      timestamp: "2026-10-27T11:15:00Z"
    }
  ],

  // Marks data (Sessional out of 30, PUT out of 70, Internal out of 20)
  marks: [
    {
      id: "mk-1",
      rollNo: "2404850100002",
      studentName: "Aayush Kumar",
      subjectCode: "KCS-601",
      subjectName: "Machine Learning",
      sessional: 28, // out of 30
      put: 64,        // out of 70
      attendanceScore: 5, // out of 5
      internalMarks: 19, // out of 20
      status: "Verified",
      isLocked: false
    },
    {
      id: "mk-2",
      rollNo: "2404850100002",
      studentName: "Aayush Kumar",
      subjectCode: "KCS-602",
      subjectName: "Compiler Design",
      sessional: 26,
      put: 61,
      attendanceScore: 4.5,
      internalMarks: 18,
      status: "Verified",
      isLocked: false
    },
    {
      id: "mk-3",
      rollNo: "2404850100002",
      studentName: "Aayush Kumar",
      subjectCode: "KCS-603",
      subjectName: "Computer Networks",
      sessional: 27,
      put: 62,
      attendanceScore: 4.5,
      internalMarks: 18.5,
      status: "Verified",
      isLocked: false
    },
    {
      id: "mk-4",
      rollNo: "2404850100002",
      studentName: "Aayush Kumar",
      subjectCode: "KCS-061",
      subjectName: "Cloud Computing",
      sessional: 25,
      put: 59,
      attendanceScore: 4,
      internalMarks: 17,
      status: "Verified",
      isLocked: false
    },
    {
      id: "mk-5",
      rollNo: "2404850100002",
      studentName: "Aayush Kumar",
      subjectCode: "KOE-068",
      subjectName: "Cyber Security & Laws",
      sessional: 24,
      put: 58,
      attendanceScore: 3.5,
      internalMarks: 16.5,
      status: "Verified",
      isLocked: false
    },
    {
      id: "mk-6",
      rollNo: "2404850100002",
      studentName: "Aayush Kumar",
      subjectCode: "KCS-651",
      subjectName: "Machine Learning Lab",
      sessional: 30,
      put: 68,
      attendanceScore: 5,
      internalMarks: 20,
      status: "Verified",
      isLocked: false
    },
    // Student 2: Priya Patel
    {
      id: "mk-7",
      rollNo: "2404850100066",
      studentName: "Ayushman",
      subjectCode: "KCS-601",
      subjectName: "Machine Learning",
      sessional: 29,
      put: 66,
      attendanceScore: 5,
      internalMarks: 19.5,
      status: "Verified",
      isLocked: false
    },
    {
      id: "mk-8",
      rollNo: "2404850100066",
      subjectCode: "KCS-602",
      studentName: "Ayushman",
      subjectName: "Compiler Design",
      sessional: 27,
      put: 63,
      attendanceScore: 4.5,
      internalMarks: 18.5,
      status: "Verified",
      isLocked: false
    }
  ],

  // AKTU One View Master Records
  aktuRecords: {
    "2404850100002": {
      rollNo: "2404850100002",
      dob: "2003-04-15",
      name: "AAYUSH KUMAR",
      fatherName: "MR. SANDEEP KUMAR KUSHWAHA",
      motherName: "MRS. ARCHANA MAURYA",
      instituteCode: "0478",
      instituteName: "SRGI COLLEGE OF ENGINEERING & TECHNOLOGY, LUCKNOW",
      course: "B.Tech",
      branch: "Computer Science & Engineering",
      status: "REGULAR",
      currentSemester: "V",
      currentSgpa: "8.65",
      overallCgpa: "8.53",
      division: "FIRST DIVISION WITH DISTINCTION",
      totalCreditsPassed: 108,
      semesters: [
        { sem: "Sem I", sgpa: "8.42", credits: 20, status: "PASS", session: "2021-22" },
        { sem: "Sem II", sgpa: "8.65", credits: 20, status: "PASS", session: "2021-22" },
        { sem: "Sem III", sgpa: "8.20", credits: 22, status: "PASS", session: "2022-23" },
        { sem: "Sem IV", sgpa: "8.55", credits: 22, status: "PASS", session: "2022-23" },
        { sem: "Sem V (Current UT/SGPA)", sgpa: "8.78", credits: 24, status: "PASS", session: "2023-24" }
      ]
    }
  },

  // Fee Bifurcation & Ledger
  fees: {
    studentId: "std-1",
    rollNo: "2404850100002",
    accounts: [
      {
        id: "acc-academic",
        title: "College Academic Fee",
        description: "Tuition, Lab Facilities, University Exam & Library Charges",
        totalAmount: 75000,
        paidAmount: 50000,
        pendingAmount: 25000,
        dueDate: "2026-11-15",
        status: "Pending"
      },
      {
        id: "acc-transport",
        title: "Bus / Transport Fee",
        description: "Annual Campus Route - City Center to SRGI Main Gate",
        totalAmount: 24000,
        paidAmount: 24000,
        pendingAmount: 0,
        dueDate: "2026-08-30",
        status: "Paid"
      },
      {
        id: "acc-hostel",
        title: "Hostel & Mess Fee",
        description: "Room Rent, Electricity, High-Speed Wi-Fi & Mess Subscription",
        totalAmount: 65000,
        paidAmount: 35000,
        pendingAmount: 30000,
        dueDate: "2026-11-30",
        status: "Pending"
      }
    ],
    ledger: [
      {
        id: "tx-101",
        date: "2026-08-10",
        category: "Bus / Transport Fee",
        amount: 24000,
        mode: "UPI (Google Pay)",
        refNo: "UPI/623491028391",
        receiptNo: "SRGI-REC-2026-8901",
        status: "Success"
      },
      {
        id: "tx-102",
        date: "2026-08-14",
        category: "College Academic Fee",
        amount: 50000,
        mode: "Net Banking (SBI)",
        refNo: "SBI-TX-99381029",
        receiptNo: "SRGI-REC-2026-9042",
        status: "Success"
      },
      {
        id: "tx-103",
        date: "2026-08-20",
        category: "Hostel & Mess Fee",
        amount: 35000,
        mode: "UPI (PhonePe)",
        refNo: "UPI/772391029831",
        receiptNo: "SRGI-REC-2026-9218",
        status: "Success"
      }
    ]
  },

  // Cafeteria Outlets & Menu Items
  cafeteria: {
    outlets: [
      {
        id: "out-1",
        name: "SRGI Central Canteen",
        location: "Student Activity Center (SAC), Ground Floor",
        rating: 4.8,
        openHours: "08:30 AM - 08:00 PM",
        tag: "Full Meals & Snacks"
      },
      {
        id: "out-2",
        name: "Nescafé Food Court",
        location: "Between Block-B & Library Lawns",
        rating: 4.9,
        openHours: "08:00 AM - 09:30 PM",
        tag: "Artisan Coffee, Maggi & Quick Bites"
      },
      {
        id: "out-3",
        name: "Food Court Express",
        location: "Sports Complex Pavilion",
        rating: 4.6,
        openHours: "09:00 AM - 07:00 PM",
        tag: "South Indian & Street Delights"
      }
    ],
    menu: [
      { id: "m-1", outletId: "out-1", name: "SRGI Deluxe Thali", price: 90, category: "Meals", isVeg: true, prepTime: "10 mins" },
      { id: "m-2", outletId: "out-1", name: "Paneer Butter Masala Combo", price: 110, category: "Meals", isVeg: true, prepTime: "12 mins" },
      { id: "m-3", outletId: "out-1", name: "Chole Bhature (2 Pcs)", price: 65, category: "Snacks", isVeg: true, prepTime: "8 mins" },
      { id: "m-4", outletId: "out-2", name: "Cold Coffee Frappe with Ice Cream", price: 60, category: "Beverages", isVeg: true, prepTime: "4 mins" },
      { id: "m-5", outletId: "out-2", name: "Cheese Vegetable Maggi", price: 50, category: "Quick Bites", isVeg: true, prepTime: "6 mins" },
      { id: "m-6", outletId: "out-2", name: "Grilled Paneer Sandwich", price: 70, category: "Quick Bites", isVeg: true, prepTime: "8 mins" },
      { id: "m-7", outletId: "out-3", name: "Crispy Masala Dosa + Sambar", price: 60, category: "South Indian", isVeg: true, prepTime: "7 mins" },
      { id: "m-8", outletId: "out-3", name: "Steamed Idli Sambar (4 Pcs)", price: 45, category: "South Indian", isVeg: true, prepTime: "5 mins" }
    ],
    bookings: [
      {
        id: "bk-1",
        token: "SRGI-TK-4821",
        studentName: "Aayush Kumar",
        rollNo: "2404850100002",
        outlet: "SRGI Central Canteen",
        seatingMode: "With Seats (Reserved Dine-In Table #T-08)",
        items: [
          { name: "SRGI Deluxe Thali", qty: 1, price: 90 }
        ],
        totalAmount: 90,
        paymentStatus: "Verified & Paid via UPI QR",
        status: "Ready for Pickup / Table Reserved",
        createdAt: "2026-10-27T12:45:00Z"
      }
    ]
  },

  // Digital Documents Vault
  documents: [
    {
      id: "doc-1",
      title: "AKTU Semester V Official Marksheet",
      category: "Marksheets",
      fileType: "pdf",
      fileSize: "1.4 MB",
      uploadDate: "2026-02-15",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "Original verified marksheet issued by AKTU Lucknow for Odd Sem 2023-24."
    },
    {
      id: "doc-2",
      title: "Even Semester 2025-26 Admit Card",
      category: "Admit Cards",
      fileType: "pdf",
      fileSize: "840 KB",
      uploadDate: "2026-04-10",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "Center Admit Card with signature stamp of Controller of Examination."
    },
    {
      id: "doc-3",
      title: "AWS Certified Cloud Practitioner Certificate",
      category: "Certificates",
      fileType: "image",
      fileSize: "2.1 MB",
      uploadDate: "2026-07-22",
      url: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800",
      description: "Global AWS Certification credential ID: AWS-SRGI-99210."
    },
    {
      id: "doc-4",
      title: "Machine Learning End-Semester Mini Project",
      category: "Assignments",
      fileType: "pdf",
      fileSize: "3.2 MB",
      uploadDate: "2026-10-20",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      description: "Research report on Sentiment Analysis using Hybrid CNN-LSTM Architecture."
    }
  ],

  // Full Campus Timetable (09:00 AM - 04:30 PM with 7 periods & breaks)
  timetable: [
    {
      id: "tt-1",
      periodIndex: 1,
      periodTime: "09:00 AM - 10:00 AM",
      type: "lecture",
      title: "Period 1",
      subject: "Machine Learning",
      code: "KCS-601",
      faculty: "Dr. Amit Verma",
      room: "LT-201",
      isSubstituted: false,
      substituteFaculty: null
    },
    {
      id: "tt-2",
      periodIndex: 2,
      periodTime: "10:00 AM - 11:00 AM",
      type: "lecture",
      title: "Period 2",
      subject: "Compiler Design",
      code: "KCS-602",
      faculty: "Prof. Neha Gupta",
      room: "LT-202",
      isSubstituted: false,
      substituteFaculty: null
    },
    {
      id: "tt-break-1",
      periodIndex: 0,
      periodTime: "11:00 AM - 11:10 AM",
      type: "break",
      title: "Morning Tea Break",
      subject: "Morning Tea & Networking",
      duration: "10 min",
      room: "Campus Courtyard / Pantries"
    },
    {
      id: "tt-3",
      periodIndex: 3,
      periodTime: "11:10 AM - 12:05 PM",
      type: "lecture",
      title: "Period 3",
      subject: "Computer Networks",
      code: "KCS-603",
      faculty: "Dr. S. K. Singh",
      room: "LT-201",
      isSubstituted: false,
      substituteFaculty: null
    },
    {
      id: "tt-4",
      periodIndex: 4,
      periodTime: "12:05 PM - 01:00 PM",
      type: "lecture",
      title: "Period 4",
      subject: "Cloud Computing",
      code: "KCS-061",
      faculty: "Prof. Rajesh Tiwari",
      room: "LT-203",
      isSubstituted: false,
      substituteFaculty: null
    },
    {
      id: "tt-break-2",
      periodIndex: 0,
      periodTime: "01:00 PM - 01:50 PM",
      type: "break",
      title: "Lunch Break",
      subject: "Dining & Relaxation",
      duration: "50 min",
      room: "SRGI Central Canteen / Lawns"
    },
    {
      id: "tt-5",
      periodIndex: 5,
      periodTime: "01:50 PM - 02:40 PM",
      type: "lecture",
      title: "Period 5",
      subject: "Machine Learning Lab",
      code: "KCS-651",
      faculty: "Dr. Amit Verma",
      room: "AI/ML Lab 3",
      isSubstituted: false,
      substituteFaculty: null
    },
    {
      id: "tt-break-3",
      periodIndex: 0,
      periodTime: "02:40 PM - 02:50 PM",
      type: "break",
      title: "Afternoon Tea Break",
      subject: "Refreshment Break",
      duration: "10 min",
      room: "Campus Café"
    },
    {
      id: "tt-6",
      periodIndex: 6,
      periodTime: "02:50 PM - 03:40 PM",
      type: "lecture",
      title: "Period 6",
      subject: "Cyber Security & Laws",
      code: "KOE-068",
      faculty: "Dr. Meenakshi Rai",
      room: "LT-204",
      isSubstituted: false,
      substituteFaculty: null
    },
    {
      id: "tt-7",
      periodIndex: 7,
      periodTime: "03:40 PM - 04:30 PM",
      type: "lecture",
      title: "Period 7",
      subject: "Project & Seminar Work",
      code: "KCS-652",
      faculty: "Prof. Neha Gupta",
      room: "Seminar Hall 1",
      isSubstituted: false,
      substituteFaculty: null
    }
  ],

  // Student Blogs Platform
  blogs: [
    {
      id: "blg-1",
      title: "Demystifying Transformer Architecture: From Attention Mechanism to LLMs",
      author: "Aayush Kumar",
      authorRoll: "2404850100002",
      authorRole: "Student (5th Sem CSE)",
      category: "Artificial Intelligence",
      tags: ["DeepLearning", "PyTorch", "Transformers"],
      content: "Understanding self-attention mechanisms in Transformer models requires stripping away the matrix algebra abstraction and examining how query, key, and value vectors create contextual embeddings across tokens...",
      status: "Published",
      likes: 42,
      createdAt: "2026-10-22T14:30:00Z",
      reviewedBy: "Prof. Neha Gupta",
      reviewComment: "Well-explained technical concepts with clear diagrams. Approved for college technical journal."
    },
    {
      id: "blg-2",
      title: "Microservices Design Patterns with Docker & Kubernetes",
      author: "Ayushman",
      authorRoll: "2404850100066",
      authorRole: "Student (5th Sem CSE)",
      category: "Cloud Engineering",
      tags: ["Docker", "K8s", "DevOps"],
      content: "When transitioning from monolithic backends to distributed microservices, service mesh solutions like Istio and API gateways like Kong provide essential circuit breaking, traffic shaping, and observability...",
      status: "Pending Verification",
      likes: 0,
      createdAt: "2026-10-26T16:00:00Z",
      reviewedBy: null,
      reviewComment: null
    }
  ],

  // Complaints & Grievance Portal
  grievances: [
    {
      id: "TCK-8812",
      studentName: "Aayush Kumar",
      rollNo: "2404850100002",
      category: "Infrastructure",
      subject: "Projector flickering in Room LT-201 during Morning Lectures",
      description: "During KCS-601 lectures in LT-201, the HDMI connector keeps losing signal causing screen blackout every 5 minutes. Requesting immediate AV maintenance.",
      status: "In Progress",
      priority: "Medium",
      createdAt: "2026-10-24T10:15:00Z",
      coordinatorRemark: "Technician assigned (Job #AV-402). Replacement HDMI splitter scheduled for today 4:30 PM."
    },
    {
      id: "TCK-8805",
      studentName: "Karthik Rastogi",
      rollNo: "2404850100087",
      category: "Hostel/Mess",
      subject: "Drinking Water Cooler filter replacement on 2nd Floor Girls Hostel",
      description: "The RO water purifier on 2nd floor Block C indicates filter replacement buzzer.",
      status: "Resolved",
      priority: "High",
      createdAt: "2026-10-20T08:30:00Z",
      coordinatorRemark: "Estate Maintenance replaced carbon and sediment filters on 21-Oct-2026. Purifier tested and certified safe."
    }
  ],

  // Alumni Directory & Mentorship Network
  alumni: [
    {
      id: "alm-1",
      name: "Vikram Malhotra",
      batch: "Batch of 2022",
      branch: "CSE",
      role: "Software Development Engineer II",
      company: "Google",
      location: "Bengaluru, India",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150",
      github: "https://github.com/v-malhotra-goog",
      linkedin: "https://linkedin.com/in/vikram-malhotra",
      bio: "Working on Cloud Spanner core storage. Mentoring SRGI students in System Design and DSA algorithms."
    },
    {
      id: "alm-2",
      name: "Ishita Saxena",
      batch: "Batch of 2021",
      branch: "IT",
      role: "Cloud Solutions Architect",
      company: "Amazon Web Services (AWS)",
      location: "Hyderabad, India",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
      github: "https://github.com/ishita-aws",
      linkedin: "https://linkedin.com/in/ishita-saxena",
      bio: "Ex-SRGI Gold Medalist. Helping juniors crack AWS certifications and FAANG off-campus drives."
    },
    {
      id: "alm-3",
      name: "Karan Johri",
      batch: "Batch of 2023",
      branch: "CSE",
      role: "Full Stack Engineer",
      company: "Microsoft",
      location: "Noida, India",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150",
      github: "https://github.com/karan-johri",
      linkedin: "https://linkedin.com/in/karan-johri",
      bio: "Building Azure AI developer tooling. Open to resume reviews and mock interviews."
    },
    {
      id: "alm-4",
      name: "Ritika Sen",
      batch: "Batch of 2020",
      branch: "ECE",
      role: "Senior Consultant",
      company: "Deloitte",
      location: "Gurugram, India",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
      github: "https://github.com/ritika-sen",
      linkedin: "https://linkedin.com/in/ritika-sen",
      bio: "Specializing in Cyber Risk & Enterprise Security architecture. Ready to guide SRGI students."
    }
  ],

  // Mentorship Inquiries Log
  mentorshipInquiries: [],

  // Course Upskilling & Certification Hub
  upskillingCourses: [
    {
      id: "crs-1",
      title: "AWS Certified Solutions Architect Associate (SAA-C03)",
      provider: "SRGI Cloud Center of Excellence",
      instructor: "AWS Certified Specialist Trainer",
      duration: "6 Weeks (Weekend Live Sessions)",
      level: "Intermediate",
      enrolledCount: 142,
      maxSeats: 160,
      mode: "Hybrid (Smart Lab 4 + Live Portal)",
      badgeUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300",
      description: "Comprehensive hands-on training covering VPC, EC2, S3, IAM, DynamoDB, RDS, and High Availability Multi-AZ Architectures."
    },
    {
      id: "crs-2",
      title: "Full-Stack AI Application Engineering Bootcamp",
      provider: "SRGI Tech Innovation Hub",
      instructor: "Industry Expert from Microsoft",
      duration: "4 Weeks (Intensive)",
      level: "Advanced",
      enrolledCount: 118,
      maxSeats: 120,
      mode: "Campus Innovation Lab",
      badgeUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=300",
      description: "Build production LLM agents using React, FastAPI, LangChain, Vector Embeddings, and Pinecone database."
    },
    {
      id: "crs-3",
      title: "SRGI Annual National Hackathon: Smart India Edition 2026",
      provider: "Department of CSE & AICTE Cell",
      instructor: "Hackathon Jury & Mentors",
      duration: "36-Hour Non-stop Live Coding",
      level: "All Batches Open",
      enrolledCount: 380,
      maxSeats: 500,
      mode: "SRGI Main Auditorium & Incubation Center",
      badgeUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=300",
      description: "Grand cash prizes worth ₹1,50,000! Tracks: Smart Governance, Healthcare AI, Green Tech, and FinTech Security."
    }
  ],

  // Student course enrollments
  courseEnrollments: [
    {
      id: "enr-1",
      courseId: "crs-1",
      studentId: "std-1",
      studentName: "Aayush Kumar",
      rollNo: "2404850100002",
      enrolledAt: "2026-10-15T09:00:00Z",
      status: "Confirmed & Seat Reserved"
    }
  ],

  // Campus Notice Board & Events
  notices: [
    {
      id: "not-1",
      title: "Pre-University Test (PUT) Exam Schedule Announced — Odd Semester 2026",
      category: "Urgent Circular",
      date: "2026-10-27",
      issuedBy: "Controller of Examinations, SRGI",
      content: "All 3rd and 4th year B.Tech students are hereby informed that Pre-University Tests (PUT) will commence from 18th November 2026. Hall tickets will be released via EduPort Vault.",
      isUrgent: true,
      rsvpCount: 284,
      isRsvped: false
    },
    {
      id: "not-2",
      title: "Venue Relocation: KCS-601 Machine Learning Class on Wednesday",
      category: "Lecture Relocation",
      date: "2026-10-27",
      issuedBy: "Dean Academics & Timetable Committee",
      content: "Due to annual symposium setup in LT-201, Period 1 on Wednesday will be conducted in Main Seminar Hall 2. All students please note.",
      isUrgent: false,
      rsvpCount: 96,
      isRsvped: true
    },
    {
      id: "not-3",
      title: "Campus Placement Drive: Infosys & Tech Mahindra Final Shortlist",
      category: "Placement Cell",
      date: "2026-10-25",
      issuedBy: "Corporate Relations & Training Cell",
      content: "Shortlisted candidates for Technical Interview Round 2 must report in formal attire to Conference Hall C at 09:30 AM with hard copies of resume and marksheet vault.",
      isUrgent: false,
      rsvpCount: 152,
      isRsvped: false
    }
  ],

  // Faculty Directory & Staff Contact
  facultyDirectory: [
    {
      id: "fac-dir-1",
      name: "Dr. Amit Verma",
      designation: "Assistant Professor & AI/ML Lead",
      department: "Computer Science & Engineering",
      cabin: "Block-B, Room 302",
      email: "amit.verma@srgi.ac.in",
      phone: "+91 98234 56789",
      officeHours: "Mon-Fri: 03:00 PM - 04:30 PM",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    },
    {
      id: "fac-dir-2",
      name: "Prof. Neha Gupta",
      designation: "Assistant Professor & Academic Coordinator",
      department: "Computer Science & Engineering",
      cabin: "Admin Block C-104",
      email: "neha.gupta@srgi.ac.in",
      phone: "+91 98345 67890",
      officeHours: "Tue-Sat: 02:00 PM - 04:00 PM",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"
    },
    {
      id: "fac-dir-3",
      name: "Dr. R. K. Sharma",
      designation: "Professor & Head of Department",
      department: "Computer Science & Engineering",
      cabin: "HOD Executive Suite, Ground Floor",
      email: "rk.sharma@srgi.ac.in",
      phone: "+91 98111 22334",
      officeHours: "Mon-Fri: 11:30 AM - 01:00 PM",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
    },
    {
      id: "fac-dir-4",
      name: "Dr. S. K. Singh",
      designation: "Associate Professor (Networks & Security)",
      department: "Computer Science & Engineering",
      cabin: "Block-B, Room 208",
      email: "sk.singh@srgi.ac.in",
      phone: "+91 98456 78901",
      officeHours: "Mon, Wed, Fri: 01:30 PM - 03:00 PM",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
    }
  ],

  // Faculty Cabin Appointments Booked by Students
  cabinAppointments: [
    {
      id: "apt-1",
      studentName: "Aarav Sharma",
      rollNo: "2101330100045",
      facultyName: "Dr. Amit Verma",
      date: "2026-10-29",
      timeSlot: "03:30 PM - 03:50 PM",
      purpose: "Machine Learning End-Sem Project Consultation & Model Review",
      status: "Confirmed",
      cabin: "Block-B, Room 302"
    }
  ],

  // Faculty Assignments & Grading
  assignments: [
    {
      id: "asg-1",
      title: "Lab Assignment 3: Gradient Descent & Loss Optimization in PyTorch",
      subject: "Machine Learning (KCS-601)",
      subjectCode: "KCS-601",
      faculty: "Dr. Amit Verma",
      dueDate: "2026-10-31",
      totalMarks: 20,
      instructions: "Implement stochastic gradient descent with momentum and Adam optimizer from scratch without using autograd. Submit your Jupyter notebook with loss curves.",
      attachmentUrl: "/sample-assignment.pdf",
      submissionsCount: 48,
      totalStudents: 60,
      submissions: [
        {
          studentId: "std-1",
          rollNo: "2101330100045",
          studentName: "Aarav Sharma",
          submissionDate: "2026-10-26",
          fileUrl: "/aarav-assignment-3.ipynb",
          score: 19,
          remarks: "Excellent implementation of momentum update step and clear convergence graphs.",
          status: "Graded"
        },
        {
          studentId: "std-2",
          rollNo: "2101330100046",
          studentName: "Priya Patel",
          submissionDate: "2026-10-27",
          fileUrl: "/priya-assignment-3.ipynb",
          score: null,
          remarks: null,
          status: "Submitted (Pending Grading)"
        }
      ]
    }
  ],

  // Faculty Personal Delivery Logs
  facultyLogs: [
    {
      id: "flg-1",
      facultyId: "fac-1",
      facultyName: "Dr. Amit Verma",
      date: "2026-10-27",
      period: "Period 1 (09:00 - 10:00 AM)",
      subject: "Machine Learning (KCS-601)",
      section: "CSE-A",
      topicCovered: "Backpropagation algorithm in Multi-Layer Perceptrons and Activation Functions",
      presentCount: 52,
      totalEnrolled: 60,
      room: "LT-201"
    },
    {
      id: "flg-2",
      facultyId: "fac-1",
      facultyName: "Dr. Amit Verma",
      date: "2026-10-26",
      period: "Period 2 (10:00 - 11:00 AM)",
      subject: "Machine Learning (KCS-601)",
      section: "CSE-A",
      topicCovered: "Linear and Logistic Regression Cost Function Minimization",
      presentCount: 55,
      totalEnrolled: 60,
      room: "LT-201"
    }
  ],

  // Leave Applications (Faculty & Coordinator submitted -> HOD review)
  leaveApplications: [
    {
      id: "lv-1",
      applicantId: "fac-1",
      applicantName: "Dr. Amit Verma",
      role: "faculty",
      department: "Computer Science & Engineering",
      leaveType: "Duty Leave (Conference)",
      startDate: "2026-11-04",
      endDate: "2026-11-06",
      daysCount: 3,
      reason: "Presenting research paper on Edge AI at IEEE International Conference in New Delhi.",
      status: "Pending",
      appliedAt: "2026-10-26T15:00:00Z",
      hodRemarks: null
    },
    {
      id: "lv-2",
      applicantId: "coord-1",
      applicantName: "Prof. Neha Gupta",
      role: "coordinator",
      department: "Computer Science & Engineering",
      leaveType: "Casual Leave",
      startDate: "2026-10-30",
      endDate: "2026-10-30",
      daysCount: 1,
      reason: "Urgent personal family engagement.",
      status: "Approved",
      appliedAt: "2026-10-24T11:00:00Z",
      hodRemarks: "Approved. Please handover pending exam mark entry to Prof. Rajesh."
    }
  ],

  // Global Notifications (Top Navbar Popover)
  notifications: [
    {
      id: "notif-1",
      userId: "std-1",
      title: "Absent Alert Logged",
      message: "You were marked ABSENT for Period 3 (Computer Networks). Instant WhatsApp dispatch sent to parent.",
      category: "Attendance",
      isRead: false,
      timestamp: "2026-10-27T11:15:00Z",
      link: "/attendance"
    },
    {
      id: "notif-2",
      userId: "std-1",
      title: "Cafeteria Token Generated",
      message: "Your dining pre-booking #SRGI-TK-4821 is confirmed at Central Canteen.",
      category: "Cafeteria",
      isRead: false,
      timestamp: "2026-10-27T12:45:00Z",
      link: "/cafeteria"
    },
    {
      id: "notif-3",
      userId: "std-1",
      title: "PUT Exam Circular",
      message: "Controller of Exams has released the Pre-University Test schedule.",
      category: "Academics",
      isRead: true,
      timestamp: "2026-10-27T08:00:00Z",
      link: "/notice-board"
    },
    {
      id: "notif-4",
      userId: "fac-1",
      title: "Lecture Marked Successfully",
      message: "Attendance for Period 1 Machine Learning (52 Present / 8 Absent) recorded.",
      category: "Attendance",
      isRead: false,
      timestamp: "2026-10-27T10:05:00Z",
      link: "/faculty-attendance"
    },
    {
      id: "notif-5",
      userId: "hod-1",
      title: "New Leave Application Pending",
      message: "Dr. Amit Verma has requested 3 days Duty Leave for IEEE Conference.",
      category: "Approvals",
      isRead: false,
      timestamp: "2026-10-26T15:05:00Z",
      link: "/hod-leaves"
    }
  ]
};

// Database helper
class DB {
  constructor() {
    this.init();
  }

  init() {
    try {
      if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), 'utf-8');
      }
    } catch (e) {
      console.error('Error initializing DB:', e);
    }
  }

  read() {
    try {
      if (!fs.existsSync(DB_PATH)) {
        this.write(defaultData);
        return defaultData;
      }
      const raw = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(raw);
    } catch (e) {
      console.error('Error reading DB, falling back to default:', e);
      return defaultData;
    }
  }

  write(data) {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
      return true;
    } catch (e) {
      console.error('Error writing DB:', e);
      return false;
    }
  }

  update(fn) {
    const data = this.read();
    const updated = fn(data) || data;
    this.write(updated);
    return updated;
  }
}

export const db = new DB();
