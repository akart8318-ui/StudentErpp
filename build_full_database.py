import json
import random

# Load the parsed students
with open('parsed_students.json', 'r', encoding='utf-8') as f:
    parsed_students = json.load(f)

# Subjects for CSE 3A (2nd Year, 3rd Semester)
subjects = [
    { "code": "KCS-301", "name": "Data Structures & Algorithms", "faculty": "Dr. Amit Verma", "credits": 4, "room": "LT-201" },
    { "code": "KCS-302", "name": "Computer Organization & Architecture", "faculty": "Dr. S. K. Singh", "credits": 4, "room": "LT-202" },
    { "code": "KCS-303", "name": "Discrete Mathematics", "faculty": "Prof. Neha Gupta", "credits": 3, "room": "LT-201" },
    { "code": "KOE-038", "name": "Technical Communication", "faculty": "Prof. Rajesh Tiwari", "credits": 3, "room": "LT-203" },
    { "code": "KCS-351", "name": "Data Structures Lab", "faculty": "Dr. Amit Verma", "credits": 2, "room": "AI/DSA Lab 2" },
    { "code": "KCS-352", "name": "Computer Organization Lab", "faculty": "Dr. S. K. Singh", "credits": 2, "room": "Hardware Lab 1" }
]

users = []

# Staff users
users.append({
    "id": "fac-1",
    "role": "faculty",
    "name": "Dr. Amit Verma",
    "email": "amit.verma@srgi.ac.in",
    "phone": "+91 98234 56789",
    "facultyId": "FAC-SRGI-1042",
    "password": "FAC-SRGI-1042",
    "designation": "Assistant Professor",
    "department": "Computer Science & Engineering",
    "cabin": "Block-B, Room 302",
    "officeHours": "Mon-Fri: 03:00 PM - 04:30 PM",
    "assignedSubject": "Data Structures (KCS-301)",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
})

users.append({
    "id": "coord-1",
    "role": "coordinator",
    "name": "Prof. Neha Gupta",
    "email": "neha.gupta@srgi.ac.in",
    "phone": "+91 98345 67890",
    "facultyId": "COORD-SRGI-2005",
    "password": "COORD-SRGI-2005",
    "designation": "Academic & Exam Coordinator (CSE 3A)",
    "department": "Computer Science & Engineering",
    "section": "CSE-3A",
    "cabin": "Admin Block C-104",
    "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"
})

users.append({
    "id": "hod-1",
    "role": "hod",
    "name": "Dr. R. K. Sharma",
    "email": "rk.sharma@srgi.ac.in",
    "phone": "+91 98111 22334",
    "facultyId": "HOD-SRGI-001",
    "password": "HOD-SRGI-001",
    "designation": "Head of Department (CSE)",
    "department": "Computer Science & Engineering",
    "cabin": "HOD Executive Suite, Main Academic Block",
    "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
})

all_attendance_overviews = {}
all_daily_logs = []
all_absent_alerts = []
all_marks = []
all_aktu_records = {}
all_fees = {}
all_documents = {}

# Avatar pool
male_avatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150",
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150",
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150"
]
female_avatars = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150"
]

female_names_indicators = ['adeeba', 'akriti', 'amrita', 'anamika', 'anjali', 'anshika', 'anveshika', 'archita', 'ayushi', 'divya', 'jahnvi', 'kartika', 'muskan', 'neha', 'pranjali', 'rajnandani', 'richa', 'saloni', 'supriya', 'vaishnavi', 'vanya']

random.seed(42)

for idx, s in enumerate(parsed_students):
    s_no = s['s_no']
    roll = s['roll']
    name = s['name']
    linkedin = s['linkedin']
    
    is_female = any(fn in name.lower() for fn in female_names_indicators)
    avatar = female_avatars[idx % len(female_avatars)] if is_female else male_avatars[idx % len(male_avatars)]
    
    clean_name_parts = name.split()
    first_name = clean_name_parts[0].lower()
    last_name = clean_name_parts[-1].lower() if len(clean_name_parts) > 1 else 'cse'
    email = f"{first_name}.{last_name}{roll[-3:]}@srgi.ac.in"
    phone = f"+91 98{roll[-4:]}{1000 + (s_no * 37) % 9000}"[:15]
    guardian_phone = f"+91 97{roll[-4:]}{1100 + (s_no * 43) % 8900}"[:15]
    github = f"https://github.com/{first_name}-{last_name}-{roll[-3:]}"
    dob = f"2004-{(s_no % 12) + 1:02d}-{(s_no % 25) + 1:02d}"

    student_obj = {
        "id": f"std-{roll}",
        "s_no": s_no,
        "role": "student",
        "name": name,
        "email": email,
        "phone": phone,
        "rollNo": roll,
        "password": roll, # Password is their roll number as requested!
        "course": "B.Tech",
        "branch": "Computer Science & Engineering",
        "semester": "3rd Semester",
        "section": "CSE-3A",
        "batch": "2024-2028",
        "avatar": avatar,
        "github": github,
        "linkedin": linkedin,
        "guardianPhone": guardian_phone,
        "dob": dob
    }
    users.append(student_obj)

    # Calculate dynamic attendance
    # A few students have warning (<75%), most have 80-92%
    base_rate = 84.5 + ((s_no * 7) % 13) - 4
    if s_no in [12, 33, 49]: # Demonstration of shortage warning (<75%)
        base_rate = 71.5 + (s_no % 3)
    
    total_lectures = 142
    attended_lectures = int(round((base_rate / 100.0) * total_lectures))
    overall_percentage = round((attended_lectures / total_lectures) * 100, 2)
    attendance_status = "SAFE" if overall_percentage >= 75.0 else "WARNING"

    sub_attendance = []
    for sub in subjects:
        sub_total = 28 if 'Lab' not in sub['name'] else 14
        sub_pct = round(min(100.0, max(64.0, overall_percentage + ((s_no + len(sub['code'])) % 11) - 5)), 1)
        sub_att = int(round((sub_pct / 100.0) * sub_total))
        sub_attendance.append({
            "code": sub["code"],
            "name": sub["name"],
            "attended": sub_att,
            "total": sub_total,
            "percentage": sub_pct,
            "status": "SAFE" if sub_pct >= 75.0 else "WARNING"
        })

    all_attendance_overviews[roll] = {
        "studentId": f"std-{roll}",
        "rollNo": roll,
        "name": name,
        "totalLectures": total_lectures,
        "attendedLectures": attended_lectures,
        "overallPercentage": overall_percentage,
        "threshold": 75.0,
        "status": attendance_status,
        "subjects": sub_attendance
    }

    # Daily attendance logs for this student
    all_daily_logs.extend([
        {
            "id": f"log-{roll}-1",
            "rollNo": roll,
            "date": "2026-10-27",
            "period": "Period 1 (09:00 - 10:00 AM)",
            "subject": "Data Structures & Algorithms (KCS-301)",
            "faculty": "Dr. Amit Verma",
            "status": "Present" if s_no % 5 != 0 else "Absent",
            "room": "LT-201",
            "alertSent": s_no % 5 == 0
        },
        {
            "id": f"log-{roll}-2",
            "rollNo": roll,
            "date": "2026-10-27",
            "period": "Period 2 (10:00 - 11:00 AM)",
            "subject": "Computer Organization & Architecture (KCS-302)",
            "faculty": "Dr. S. K. Singh",
            "status": "Present",
            "room": "LT-202",
            "alertSent": False
        },
        {
            "id": f"log-{roll}-3",
            "rollNo": roll,
            "date": "2026-10-27",
            "period": "Period 3 (11:10 AM - 12:05 PM)",
            "subject": "Discrete Mathematics (KCS-303)",
            "faculty": "Prof. Neha Gupta",
            "status": "Present",
            "room": "LT-201",
            "alertSent": False
        },
        {
            "id": f"log-{roll}-4",
            "rollNo": roll,
            "date": "2026-10-26",
            "period": "Period 5 (01:50 - 02:40 PM)",
            "subject": "Data Structures Lab (KCS-351)",
            "faculty": "Dr. Amit Verma",
            "status": "Present",
            "room": "AI/DSA Lab 2",
            "alertSent": False
        }
    ])

    # If absent on period 1, create an automated absent alert record
    if s_no % 5 == 0:
        msg_text = f"SRGI EduPort Alert: Student {name} (Roll: {roll}) was marked ABSENT for Data Structures on 27-Oct-2026 during Period 1. College mandates 75% attendance for AKTU exam eligibility."
        deep_link = f"https://wa.me/{guardian_phone.replace('+', '').replace(' ', '')}?text={msg_text.replace(' ', '%20')}"
        all_absent_alerts.append({
            "id": f"alt-{roll}",
            "studentId": f"std-{roll}",
            "rollNo": roll,
            "studentName": name,
            "phone": phone,
            "guardianPhone": guardian_phone,
            "subject": "Data Structures & Algorithms (KCS-301)",
            "period": "Period 1 (09:00 - 10:00 AM)",
            "date": "2026-10-27",
            "faculty": "Dr. Amit Verma",
            "status": "Dispatched",
            "whatsappDeepLink": deep_link,
            "messagePreview": msg_text,
            "timestamp": "2026-10-27T09:15:00Z"
        })

    # Marks for this student across subjects
    for sub in subjects:
        sess = round(24 + ((s_no + len(sub['code'])) % 7), 0)
        sess = min(30, max(18, sess))
        put_score = round(56 + ((s_no * 3 + len(sub['name'])) % 15), 0)
        put_score = min(70, max(42, put_score))
        att_score = 4.5 if overall_percentage >= 75.0 else 3.5
        internal = round((sess / 30.0) * 10 + (put_score / 70.0) * 5 + att_score, 1)

        all_marks.append({
            "id": f"mk-{roll}-{sub['code']}",
            "rollNo": roll,
            "studentName": name,
            "subjectCode": sub["code"],
            "subjectName": sub["name"],
            "sessional": sess,
            "put": put_score,
            "attendanceScore": att_score,
            "internalMarks": internal,
            "status": "Audit Verified",
            "isLocked": False
        })

    # Dynamic AKTU One View Record
    sgpa_sem1 = round(7.8 + ((s_no * 3) % 18) / 10.0, 2)
    sgpa_sem2 = round(8.0 + ((s_no * 5) % 18) / 10.0, 2)
    cgpa = round((sgpa_sem1 + sgpa_sem2) / 2.0, 2)

    father_surname = name.split()[-1] if len(name.split()) > 1 else "KUMAR"
    father_name = f"MR. {name.split()[0].upper()} {father_surname}" if len(name.split()) > 1 else f"MR. SURESH {father_surname}"

    all_aktu_records[roll] = {
        "rollNo": roll,
        "dob": dob,
        "name": name.upper(),
        "fatherName": father_name,
        "motherName": f"MRS. S. {father_surname}",
        "instituteCode": "133",
        "instituteName": "SRGI COLLEGE OF ENGINEERING & TECHNOLOGY, JHANSI",
        "course": "B.Tech",
        "branch": "Computer Science & Engineering",
        "status": "REGULAR",
        "currentSemester": "III",
        "currentSgpa": str(sgpa_sem2),
        "overallCgpa": str(cgpa),
        "division": "FIRST DIVISION WITH DISTINCTION" if cgpa >= 8.0 else "FIRST DIVISION",
        "totalCreditsPassed": 42,
        "semesters": [
            { "sem": "Sem I", "sgpa": str(sgpa_sem1), "credits": 20, "status": "PASS", "session": "2024-25" },
            { "sem": "Sem II", "sgpa": str(sgpa_sem2), "credits": 22, "status": "PASS", "session": "2024-25" },
            { "sem": "Sem III (Current UT)", "sgpa": str(round(cgpa + 0.1, 2)), "credits": 24, "status": "IN PROGRESS", "session": "2025-26" }
        ]
    }

    # Fee status
    academic_paid = 50000 if s_no % 3 != 0 else 75000
    transport_paid = 24000
    hostel_paid = 35000 if s_no % 2 == 0 else 65000

    all_fees[roll] = {
        "studentId": f"std-{roll}",
        "rollNo": roll,
        "accounts": [
            {
                "id": "acc-academic",
                "title": "College Academic Fee",
                "description": "Tuition, Lab Facilities, University Exam & Library Charges",
                "totalAmount": 75000,
                "paidAmount": academic_paid,
                "pendingAmount": 75000 - academic_paid,
                "dueDate": "2026-11-15",
                "status": "Paid" if academic_paid == 75000 else "Pending"
            },
            {
                "id": "acc-transport",
                "title": "Bus / Transport Fee",
                "description": "Annual Campus Route - City Center to SRGI Main Gate",
                "totalAmount": 24000,
                "paidAmount": transport_paid,
                "pendingAmount": 0,
                "dueDate": "2026-08-30",
                "status": "Paid"
            },
            {
                "id": "acc-hostel",
                "title": "Hostel & Mess Fee",
                "description": "Room Rent, Electricity, High-Speed Wi-Fi & Mess Subscription",
                "totalAmount": 65000,
                "paidAmount": hostel_paid,
                "pendingAmount": 65000 - hostel_paid,
                "dueDate": "2026-11-30",
                "status": "Paid" if hostel_paid == 65000 else "Pending"
            }
        ],
        "ledger": [
            {
                "id": f"tx-{roll}-1",
                "date": "2026-08-10",
                "category": "Bus / Transport Fee",
                "amount": 24000,
                "mode": "UPI (Google Pay)",
                "refNo": f"UPI/623491{roll[-6:]}",
                "receiptNo": f"SRGI-REC-2026-{roll[-4:]}",
                "status": "Success"
            },
            {
                "id": f"tx-{roll}-2",
                "date": "2026-08-14",
                "category": "College Academic Fee",
                "amount": academic_paid,
                "mode": "Net Banking (SBI)",
                "refNo": f"SBI-TX-9938{roll[-4:]}",
                "receiptNo": f"SRGI-REC-2026-{1000 + s_no}",
                "status": "Success"
            }
        ]
    }

    # Documents for vault
    all_documents[roll] = [
        {
            "id": f"doc-{roll}-1",
            "title": f"AKTU Semester II Gradecard — {name}",
            "category": "Marksheets",
            "fileType": "pdf",
            "fileSize": "1.2 MB",
            "uploadDate": "2026-07-15",
            "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            "description": f"Verified marksheet for {name} (Roll: {roll}). Result: PASS ({sgpa_sem2} SGPA)."
        },
        {
            "id": f"doc-{roll}-2",
            "title": f"Odd Semester 2026-27 Admit Card — {name}",
            "category": "Admit Cards",
            "fileType": "pdf",
            "fileSize": "780 KB",
            "uploadDate": "2026-10-10",
            "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            "description": f"Hall ticket with university examination center endorsement for roll {roll}."
        },
        {
            "id": f"doc-{roll}-3",
            "title": f"Python & DSA Bootcamp Certification — {name}",
            "category": "Certificates",
            "fileType": "image",
            "fileSize": "1.8 MB",
            "uploadDate": "2026-09-05",
            "url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800",
            "description": "Certificate of completion in Data Structures and Algorithms with Distinction."
        }
    ]

# Timetable for CSE 3A
timetable = [
    {
        "id": "tt-1",
        "periodIndex": 1,
        "periodTime": "09:00 AM - 10:00 AM",
        "type": "lecture",
        "title": "Period 1",
        "subject": "Data Structures & Algorithms",
        "code": "KCS-301",
        "faculty": "Dr. Amit Verma",
        "room": "LT-201",
        "isSubstituted": False,
        "substituteFaculty": None
    },
    {
        "id": "tt-2",
        "periodIndex": 2,
        "periodTime": "10:00 AM - 11:00 AM",
        "type": "lecture",
        "title": "Period 2",
        "subject": "Computer Organization & Architecture",
        "code": "KCS-302",
        "faculty": "Dr. S. K. Singh",
        "room": "LT-202",
        "isSubstituted": False,
        "substituteFaculty": None
    },
    {
        "id": "tt-break-1",
        "periodIndex": 0,
        "periodTime": "11:00 AM - 11:10 AM",
        "type": "break",
        "title": "Morning Tea Break",
        "subject": "Morning Tea & Networking",
        "duration": "10 min",
        "room": "Campus Courtyard / Pantries"
    },
    {
        "id": "tt-3",
        "periodIndex": 3,
        "periodTime": "11:10 AM - 12:05 PM",
        "type": "lecture",
        "title": "Period 3",
        "subject": "Discrete Mathematics",
        "code": "KCS-303",
        "faculty": "Prof. Neha Gupta",
        "room": "LT-201",
        "isSubstituted": False,
        "substituteFaculty": None
    },
    {
        "id": "tt-4",
        "periodIndex": 4,
        "periodTime": "12:05 PM - 01:00 PM",
        "type": "lecture",
        "title": "Period 4",
        "subject": "Technical Communication",
        "code": "KOE-038",
        "faculty": "Prof. Rajesh Tiwari",
        "room": "LT-203",
        "isSubstituted": False,
        "substituteFaculty": None
    },
    {
        "id": "tt-break-2",
        "periodIndex": 0,
        "periodTime": "01:00 PM - 01:50 PM",
        "type": "break",
        "title": "Lunch Break",
        "subject": "Dining & Relaxation",
        "duration": "50 min",
        "room": "SRGI Central Canteen / Lawns"
    },
    {
        "id": "tt-5",
        "periodIndex": 5,
        "periodTime": "01:50 PM - 02:40 PM",
        "type": "lecture",
        "title": "Period 5",
        "subject": "Data Structures Lab",
        "code": "KCS-351",
        "faculty": "Dr. Amit Verma",
        "room": "AI/DSA Lab 2",
        "isSubstituted": False,
        "substituteFaculty": None
    },
    {
        "id": "tt-break-3",
        "periodIndex": 0,
        "periodTime": "02:40 PM - 02:50 PM",
        "type": "break",
        "title": "Afternoon Tea Break",
        "subject": "Refreshment Break",
        "duration": "10 min",
        "room": "Campus Café"
    },
    {
        "id": "tt-6",
        "periodIndex": 6,
        "periodTime": "02:50 PM - 03:40 PM",
        "type": "lecture",
        "title": "Period 6",
        "subject": "Computer Organization Lab",
        "code": "KCS-352",
        "faculty": "Dr. S. K. Singh",
        "room": "Hardware Lab 1",
        "isSubstituted": False,
        "substituteFaculty": None
    },
    {
        "id": "tt-7",
        "periodIndex": 7,
        "periodTime": "03:40 PM - 04:30 PM",
        "type": "lecture",
        "title": "Period 7",
        "subject": "Mini Project & Technical Seminar",
        "code": "KCS-353",
        "faculty": "Prof. Neha Gupta",
        "room": "Seminar Hall 1",
        "isSubstituted": False,
        "substituteFaculty": None
    }
]

# Read existing other collections (blogs, cafeteria, alumni, notices, upskilling, grievances)
with open('server/data/db.json', 'r', encoding='utf-8') as f:
    existing_db = json.load(f)

full_db = {
    "users": users,
    "subjects": subjects,
    "allAttendanceOverviews": all_attendance_overviews,
    "attendanceOverview": all_attendance_overviews[parsed_students[0]['roll']],
    "dailyAttendanceLogs": all_daily_logs,
    "absentAlerts": all_absent_alerts,
    "marks": all_marks,
    "aktuRecords": all_aktu_records,
    "allFees": all_fees,
    "fees": all_fees[parsed_students[0]['roll']],
    "allDocuments": all_documents,
    "documents": all_documents[parsed_students[0]['roll']],
    "timetable": timetable,
    "cafeteria": existing_db.get('cafeteria', {}),
    "blogs": existing_db.get('blogs', []),
    "grievances": existing_db.get('grievances', []),
    "alumni": existing_db.get('alumni', []),
    "mentorshipInquiries": existing_db.get('mentorshipInquiries', []),
    "upskillingCourses": existing_db.get('upskillingCourses', []),
    "courseEnrollments": existing_db.get('courseEnrollments', []),
    "notices": existing_db.get('notices', []),
    "facultyDirectory": existing_db.get('facultyDirectory', []),
    "cabinAppointments": existing_db.get('cabinAppointments', []),
    "assignments": existing_db.get('assignments', []),
    "facultyLogs": existing_db.get('facultyLogs', []),
    "leaveApplications": existing_db.get('leaveApplications', []),
    "notifications": existing_db.get('notifications', [])
}

with open('server/data/db.json', 'w', encoding='utf-8') as f:
    json.dump(full_db, f, indent=2)

print(f"Generated full database with {len(users)} users ({len(parsed_students)} students + 3 staff).")
print(f"Total marks rows: {len(all_marks)}")
print(f"Total AKTU records: {len(all_aktu_records)}")
print(f"Total attendance overviews: {len(all_attendance_overviews)}")
