import {
  UserProfile,
  SubjectGrade,
  Assignment,
  TestAssessment,
  TeacherFeedbackItem,
  WellnessDiagnosticEntry,
  AchievementBadge,
  MoodEntry,
  ChildInfo,
  StrugglingStudentAlert,
  BusTrackingInfo,
  DigitalGatePass,
  EmergencyAlert,
  CircularAnnouncement,
  NotificationItem,
  ChatMessage,
  FacultyMember,
  StudentBusPass,
  DailyAttendanceRecord,
  TimetablePeriod
} from '../types';

export const MOCK_USERS: Record<string, UserProfile> = {
  student: {
    id: 'usr_std_01',
    name: 'Alex Vance',
    email: 'alex.vance@edupulse.edu',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    title: 'Student',
    gradeOrSubject: 'Grade 10 - Section A'
  },
  parent: {
    id: 'usr_prt_01',
    name: 'Sarah Vance',
    email: 'sarah.vance@gmail.com',
    role: 'parent',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    title: 'Parent',
    gradeOrSubject: 'Parent of Alex & Maya'
  },
  teacher: {
    id: 'usr_tch_01',
    name: 'Dr. Marcus Thorne',
    email: 'm.thorne@edupulse.edu',
    role: 'teacher',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    title: 'Senior STEM Educator',
    gradeOrSubject: 'Physics & Advanced Mathematics'
  },
  admin: {
    id: 'usr_adm_01',
    name: 'Dr. Eleanor Vance',
    email: 'principal@edupulse.edu',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    title: 'School Principal & Director',
    gradeOrSubject: 'Central Administration'
  }
};

export const MOCK_STUDENT_SUBJECTS: SubjectGrade[] = [
  { subject: 'Advanced Physics', score: 94, grade: 'A', teacher: 'Dr. Marcus Thorne', trend: 'up', lastTestScore: 96 },
  { subject: 'Algebra & Calculus', score: 88, grade: 'A-', teacher: 'Mrs. Rebecca Sterling', trend: 'up', lastTestScore: 90 },
  { subject: 'Computer Science', score: 98, grade: 'A+', teacher: 'Mr. David Zhang', trend: 'stable', lastTestScore: 98 },
  { subject: 'World History', score: 82, grade: 'B+', teacher: 'Dr. Harrison Ford', trend: 'down', lastTestScore: 78 },
  { subject: 'Chemistry', score: 91, grade: 'A', teacher: 'Dr. Elena Rostova', trend: 'up', lastTestScore: 92 },
  { subject: 'English Literature', score: 87, grade: 'B+', teacher: 'Ms. Clara Bennett', trend: 'stable', lastTestScore: 86 }
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  {
    id: 'asg_01',
    title: 'Newton\'s Laws & Force Equilibrium Problem Set',
    subject: 'Science (Physics)',
    teacherName: 'Dr. Marcus Thorne',
    assignedDate: '2026-05-18',
    dueDate: '2026-05-25',
    instructions: 'Solve problems 1 to 15 from Chapter 4. Draw free-body force diagrams for each question clearly showing normal and gravitational components.',
    status: 'pending',
    maxScore: 100,
    priority: 'high'
  },
  {
    id: 'asg_02',
    title: 'Linear Equations & Graphing Worksheet #3',
    subject: 'Mathematics',
    teacherName: 'Mrs. Rebecca Sterling',
    assignedDate: '2026-05-15',
    dueDate: '2026-05-22',
    instructions: 'Plot lines using slope-intercept form y = mx + c and find intersection points algebraically.',
    status: 'submitted',
    score: 95,
    maxScore: 100,
    priority: 'medium',
    submittedAt: '2026-05-21',
    studentSubmission: 'Completed all graphs on grid paper with step-by-step algebra.'
  },
  {
    id: 'asg_03',
    title: 'Industrial Revolution Analytical Essay',
    subject: 'Social Studies',
    teacherName: 'Dr. Harrison Ford',
    assignedDate: '2026-05-17',
    dueDate: '2026-05-26',
    instructions: 'Write a 400-word analysis on the socioeconomic impact of steam engine mechanization on agrarian communities.',
    status: 'pending',
    maxScore: 50,
    priority: 'medium'
  },
  {
    id: 'asg_04',
    title: 'Chemical Reactions & Balancing Equations',
    subject: 'Science (Chemistry)',
    teacherName: 'Dr. Elena Rostova',
    assignedDate: '2026-05-19',
    dueDate: '2026-05-27',
    instructions: 'Complete the balancing exercises for redox and neutralization reactions in Worksheet B.',
    status: 'pending',
    maxScore: 50,
    priority: 'low'
  },
  {
    id: 'asg_05',
    title: 'Shakespearean Sonnets Paraphrase & Themes',
    subject: 'English Literature',
    teacherName: 'Ms. Clara Bennett',
    assignedDate: '2026-05-10',
    dueDate: '2026-05-16',
    instructions: 'Analyze Sonnet 18 meter, rhyme scheme, and imagery metaphor of eternal summer.',
    status: 'overdue',
    maxScore: 40,
    priority: 'high'
  }
];

export const MOCK_TESTS: TestAssessment[] = [
  {
    id: 'tst_01',
    title: 'Periodic Unit Assessment 2 - Algebra & Geometry',
    category: 'Unit Test',
    subject: 'Mathematics',
    teacherName: 'Mrs. Rebecca Sterling',
    testDate: '2026-05-12',
    testTime: '09:00 AM - 10:30 AM',
    duration: '90 Mins',
    maxMarks: 50,
    syllabus: 'Quadratic equations, Polynomial division, Similar triangles & Pythagoras theorem',
    status: 'completed',
    isPublished: true,
    obtainedMarks: 47,
    feedback: 'Outstanding mastery in factoring quadratics and neat geometric proofs.'
  },
  {
    id: 'tst_02',
    title: 'Weekly Physics Concept Check: Gravitation & Motion',
    category: 'Weekly Test',
    subject: 'Science (Physics)',
    teacherName: 'Dr. Marcus Thorne',
    testDate: '2026-05-16',
    testTime: '11:15 AM - 12:00 PM',
    duration: '45 Mins',
    maxMarks: 25,
    syllabus: 'Universal law of gravitation, Acceleration due to gravity (g), and Free fall kinematics',
    status: 'completed',
    isPublished: true,
    obtainedMarks: 21,
    feedback: 'Good conceptual grasp. Double-check numerical unit conversions (m/s²).'
  },
  {
    id: 'tst_03',
    title: 'Home Test #1: World Geography & Trade Routes',
    category: 'Home Test',
    subject: 'Social Studies',
    teacherName: 'Dr. Harrison Ford',
    testDate: '2026-05-22',
    testTime: 'Take-home assessment (2 hours limit)',
    duration: '120 Mins',
    maxMarks: 40,
    syllabus: 'Major maritime shipping straits, Silk Route historical impacts, and modern trade corridors',
    status: 'completed',
    isPublished: true,
    obtainedMarks: 36,
    feedback: 'Well-researched map annotations and clear trade treaty comparisons.'
  },
  {
    id: 'tst_04',
    title: 'Class Test: English Grammar & Reading Comprehension',
    category: 'Class Test',
    subject: 'English Literature',
    teacherName: 'Ms. Clara Bennett',
    testDate: '2026-05-24',
    testTime: '10:00 AM - 10:45 AM',
    duration: '45 Mins',
    maxMarks: 20,
    syllabus: 'Direct and indirect speech conversion, clauses, unseen passage comprehension',
    status: 'completed',
    isPublished: false,
    obtainedMarks: undefined,
    feedback: 'Pending paper evaluation by Ms. Clara Bennett.'
  },
  {
    id: 'tst_05',
    title: 'Monthly Term Comprehensive Assessment - Science',
    category: 'Monthly Test',
    subject: 'Science (Physics & Chem)',
    teacherName: 'Dr. Marcus Thorne',
    testDate: '2026-05-30',
    testTime: '09:00 AM - 11:00 AM',
    duration: '120 Mins',
    maxMarks: 80,
    syllabus: 'Units 1-4: Mechanics, Wave Optics, Chemical bonding, Acids, Bases & Salts',
    status: 'upcoming',
    isPublished: false
  },
  {
    id: 'tst_06',
    title: 'Model Examination - Mathematics Board Prep',
    category: 'Model Examination',
    subject: 'Mathematics',
    teacherName: 'Mrs. Rebecca Sterling',
    testDate: '2026-06-08',
    testTime: '09:00 AM - 12:00 PM',
    duration: '180 Mins',
    maxMarks: 100,
    syllabus: 'Full Term Syllabus covering Number Systems, Algebra, Coordinate Geometry, Trigonometry',
    status: 'upcoming',
    isPublished: false
  }
];

export const MOCK_TEACHER_FEEDBACK: TeacherFeedbackItem[] = [
  {
    id: 'fb_01',
    subject: 'Mathematics',
    teacherName: 'Mrs. Rebecca Sterling',
    teacherAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    date: '2026-05-14',
    remark: 'Aarav exhibits exceptional computational speed and algebraic clarity. Consistently completes worksheets ahead of time with zero calculation errors.',
    strengthArea: 'Quadratic algebra, Graph plotting & Mental math',
    areaOfImprovement: 'Needs to write out step-by-step theorem justifications for full geometry board marks.',
    rating: 5
  },
  {
    id: 'fb_02',
    subject: 'Science (Physics)',
    teacherName: 'Dr. Marcus Thorne',
    teacherAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    date: '2026-05-18',
    remark: 'Very curious and asks insightful conceptual questions during lab sessions. Had brief exam anxiety on Tuesday during numericals but bounced back quickly.',
    strengthArea: 'Physical intuition, Lab apparatus setup & Experimental design',
    areaOfImprovement: 'Multi-step kinematics numerical problems involving acceleration components.',
    rating: 4
  },
  {
    id: 'fb_03',
    subject: 'English Literature',
    teacherName: 'Ms. Clara Bennett',
    teacherAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    date: '2026-05-12',
    remark: 'Expressive vocabulary and thoughtful essay arguments. Homework submission was delayed this week due to science test preparation.',
    strengthArea: 'Analytical essay prose, Reading speed & Class debates',
    areaOfImprovement: 'Time management to avoid deadline clashes with STEM subjects.',
    rating: 4
  }
];

export const MOCK_WELLNESS_DIAGNOSTICS: WellnessDiagnosticEntry[] = [
  {
    id: 'wdiag_01',
    date: '2026-05-24',
    score: 4,
    moodLabel: 'Happy & Motivated',
    emoji: '😊',
    primaryTrigger: 'Algebra Exam High Score',
    symptoms: ['High focus', 'Energetic', 'Enthusiastic in class discussions'],
    aiDiagnosticAssessment: 'Child felt validated and proud after receiving 47/50 on Unit Test 2. Academic self-efficacy is high.',
    parentRecommendations: [
      'Celebrate student achievement with verbal affirmation',
      'Encourage regular sleeping schedule to sustain energy'
    ]
  },
  {
    id: 'wdiag_02',
    date: '2026-05-22',
    score: 2,
    moodLabel: 'Stressed / Overwhelmed',
    emoji: '😟',
    primaryTrigger: 'Upcoming Physics Lab & Heavy Homework Load',
    symptoms: ['Fatigue reported at 08:30 AM', 'Concentration dip during 4th period', 'Worry over numerical formulas'],
    aiDiagnosticAssessment: 'Detected dual pressure: Physics problem set was due alongside Geography home test. Late-night study (slept only 5.5 hours) caused cognitive drain.',
    parentRecommendations: [
      'Help break homework assignments into 25-minute Pomodoro intervals',
      'Enforce no-screen bedtime by 10:00 PM',
      'Assure the student that questions can be reviewed with Dr. Thorne during office hours'
    ]
  },
  {
    id: 'wdiag_03',
    date: '2026-05-20',
    score: 5,
    moodLabel: 'Ecstatic / Confident',
    emoji: '🌟',
    primaryTrigger: 'Robotics Team Project Victory',
    symptoms: ['Joyful social engagement', 'Zero anxiety flags', 'On-time bus check-in'],
    aiDiagnosticAssessment: 'Peer collaboration was highly invigorating. Active teamwork significantly buffers academic stress.',
    parentRecommendations: [
      'Encourage continuous participation in extracurricular clubs'
    ]
  },
  {
    id: 'wdiag_04',
    date: '2026-05-18',
    score: 3,
    moodLabel: 'Calm & Steady',
    emoji: '😐',
    primaryTrigger: 'Routine Mid-week Schedule',
    symptoms: ['Even emotional baseline', 'Completed all morning classes without incident'],
    aiDiagnosticAssessment: 'Balanced emotional regulation across the school day.',
    parentRecommendations: [
      'Maintain daily hydration and healthy nutrition'
    ]
  }
];

export const MOCK_BADGES: AchievementBadge[] = [
  {
    id: 'bdg_01',
    title: 'STEM Genius',
    description: 'Maintained 95%+ average in Science & Coding for 3 consecutive terms.',
    iconName: 'Zap',
    dateEarned: '2026-06-15',
    category: 'academic'
  },
  {
    id: 'bdg_02',
    title: 'Perfect Attendance',
    description: '100% attendance recorded over 60 consecutive school days.',
    iconName: 'Award',
    dateEarned: '2026-07-01',
    category: 'attendance'
  },
  {
    id: 'bdg_03',
    title: 'Mindfulness Champion',
    description: 'Completed 14 consecutive daily wellness check-ins.',
    iconName: 'Heart',
    dateEarned: '2026-07-20',
    category: 'wellness'
  },
  {
    id: 'bdg_04',
    title: 'Safety Pioneer',
    description: 'Verified bus check-in logger badge for digital security.',
    iconName: 'ShieldCheck',
    dateEarned: '2026-05-10',
    category: 'safety'
  }
];

export const MOCK_MOOD_ENTRIES: MoodEntry[] = [
  { id: 'm_01', date: '2026-07-29', score: 4, tags: ['Energized', 'Focused', 'Prepared'], note: 'Felt great during Physics lab!' },
  { id: 'm_02', date: '2026-07-28', score: 3, tags: ['Neutral', 'Tired'], note: 'Late night finishing History assignment.' },
  { id: 'm_03', date: '2026-07-27', score: 5, tags: ['Happy', 'Motivated', 'Proud'], note: 'Got top score in CS exam!' },
  { id: 'm_04', date: '2026-07-26', score: 4, tags: ['Relaxed', 'Family'], note: 'Weekend prep went smooth.' },
  { id: 'm_05', date: '2026-07-25', score: 2, tags: ['Anxious', 'Exam Stress'], note: 'Worried about History test result.' },
  { id: 'm_06', date: '2026-07-24', score: 4, tags: ['Calm', 'Balanced'] },
  { id: 'm_07', date: '2026-07-23', score: 5, tags: ['Optimistic', 'High Energy'] }
];

export const MOCK_CHILDREN: ChildInfo[] = [
  {
    id: 'c_01',
    name: 'Alex Vance',
    grade: 'Grade 10',
    section: 'A',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    gpa: 3.88,
    attendancePercent: 97.5,
    busRoute: 'Route 14 - North Sector Express',
    busStatus: 'on_route',
    feeStatus: 'paid',
    pendingFeeAmount: 0
  },
  {
    id: 'c_02',
    name: 'Maya Vance',
    grade: 'Grade 6',
    section: 'B',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    gpa: 3.92,
    attendancePercent: 99.0,
    busRoute: 'Route 14 - North Sector Express',
    busStatus: 'on_route',
    feeStatus: 'pending',
    pendingFeeAmount: 450
  }
];

export const MOCK_RISK_ALERTS: StrugglingStudentAlert[] = [
  {
    id: 'r_01',
    studentId: 'std_102',
    studentName: 'Liam Hemsworth',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    grade: 'Grade 10-A',
    riskType: 'academic',
    severity: 'high',
    reason: 'Score dropped 22% in Physics homework; missed 2 consecutive labs.',
    aiRecommendation: 'Recommend scheduling 1-on-1 review session for Newton\'s Laws & assignment deadline extension.',
    dateFlagged: '2026-07-28'
  },
  {
    id: 'r_02',
    studentId: 'std_105',
    studentName: 'Chloe Bennett',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    grade: 'Grade 10-A',
    riskType: 'wellness',
    severity: 'high',
    reason: 'Logged score 1 (Very Sad) for 3 consecutive days; high exam stress indicated.',
    aiRecommendation: 'Counselor flag raised automatically. Recommend gentle check-in by Ms. Harper.',
    dateFlagged: '2026-07-29'
  },
  {
    id: 'r_03',
    studentId: 'std_108',
    studentName: 'Ethan Wright',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    grade: 'Grade 10-A',
    riskType: 'attendance',
    severity: 'medium',
    reason: 'Unexcused absence on Monday & Friday mornings over past 2 weeks.',
    aiRecommendation: 'Send automated attendance verification request to parent via EduPulse app.',
    dateFlagged: '2026-07-27'
  }
];

export const MOCK_BUS_TRACKER: BusTrackingInfo = {
  busId: 'bus_14',
  busNumber: 'BUS-14',
  driverName: 'Robert Jenkins',
  driverPhone: '+1 (555) 382-9910',
  routeNumber: 'Route 14',
  routeName: 'North Sector -> Central Campus',
  currentSpeed: 38,
  speedLimit: 45,
  status: 'on_time',
  etaMinutes: 8,
  passengerCount: 28,
  maxCapacity: 40,
  currentBusPos: { x: 340, y: 160 },
  stops: [
    { id: 'st_1', name: 'Oakridge Estate Gate 2', time: '07:30 AM', passed: true, coords: { x: 80, y: 80 } },
    { id: 'st_2', name: 'Pinecrest Apartments', time: '07:42 AM', passed: true, coords: { x: 210, y: 120 } },
    { id: 'st_3', name: 'Maple Street Circle (Vance Stop)', time: '07:54 AM', passed: false, coords: { x: 380, y: 180 } },
    { id: 'st_4', name: 'Westside Transit Hub', time: '08:05 AM', passed: false, coords: { x: 520, y: 240 } },
    { id: 'st_5', name: 'EduPulse Academy Main Gate', time: '08:15 AM', passed: false, coords: { x: 650, y: 300 } }
  ]
};

export const MOCK_GATE_PASSES: DigitalGatePass[] = [
  {
    id: 'gp_01',
    studentName: 'Alex Vance',
    studentId: 'usr_std_01',
    parentName: 'Sarah Vance',
    reason: 'Scheduled Orthodontist Appointment',
    date: '2026-07-30',
    timeOut: '01:30 PM',
    status: 'approved',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GP-EDUPULSE-2026-778912',
    pickupPerson: 'Sarah Vance (Mother)'
  },
  {
    id: 'gp_02',
    studentName: 'Maya Vance',
    studentId: 'c_02',
    parentName: 'Sarah Vance',
    reason: 'Family Emergency Leave',
    date: '2026-07-22',
    timeOut: '11:00 AM',
    status: 'used',
    pickupPerson: 'David Vance (Father)'
  }
];

export const MOCK_EMERGENCY_ALERTS: EmergencyAlert[] = [
  {
    id: 'emg_01',
    type: 'weather',
    title: 'Heavy Rain Warning & Early Bus Dispatch',
    message: 'Due to severe torrential rainfall, afternoon buses will depart at 02:30 PM today. Parents picking up children directly please report to Gate B.',
    issuedBy: 'Admin Office - Dr. Eleanor Vance',
    timestamp: '2026-07-29 11:45 AM',
    status: 'active',
    severity: 'warning'
  },
  {
    id: 'emg_02',
    type: 'medical',
    title: 'Routine Health Checkup Drill Complete',
    message: 'Grade 9-12 annual eye & dental screenings concluded smoothly.',
    issuedBy: 'School Medical Clinic',
    timestamp: '2026-07-25 04:00 PM',
    status: 'resolved',
    severity: 'info'
  }
];

export const MOCK_CIRCULARS: CircularAnnouncement[] = [
  {
    id: 'circ_01',
    title: 'Annual Science & AI Innovation Fair 2026',
    content: 'Registration is now open for students from Grades 8 to 12. Top projects win full robotics kits and mentorship from university labs.',
    category: 'Event',
    date: '2026-07-28',
    author: 'STEM Department',
    targetRoles: ['student', 'parent', 'teacher'],
    attachmentsCount: 2
  },
  {
    id: 'circ_02',
    title: 'Important: Mid-Term Examination Schedule Released',
    content: 'The mid-term examination timetable for Term II has been published. Parents can review the subject breakdown in the Parent Portal.',
    category: 'Academic',
    date: '2026-07-26',
    author: 'Academic Council',
    targetRoles: ['student', 'parent', 'teacher'],
    attachmentsCount: 1
  },
  {
    id: 'circ_03',
    title: 'Bus Route #14 Timetable Micro-Adjustment',
    content: 'Please note morning pick-up times for Stops #2 and #3 will be advanced by 4 minutes starting next Monday due to road expansion works.',
    category: 'Transport',
    date: '2026-07-24',
    author: 'Transport Manager',
    targetRoles: ['parent', 'student'],
    attachmentsCount: 0
  },
  {
    id: 'circ_04',
    title: 'Weekly Mindfulness & Wellness Workshop',
    content: 'Join our certified adolescent mental health counselor Ms. Harper every Thursday at 3:30 PM in the Library Media Center.',
    category: 'Wellness',
    date: '2026-07-20',
    author: 'Counseling Cell',
    targetRoles: ['student', 'parent', 'teacher'],
    attachmentsCount: 1
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  // STUDENT NOTIFICATIONS
  {
    id: 'notif_std_01',
    title: 'New Homework Assigned',
    message: 'Newton\'s Laws & Force Equilibrium Problem Set is due on 2026-05-25.',
    timestamp: '12 mins ago',
    read: false,
    type: 'academic',
    targetTab: 'homework_tests',
    sourceLabel: 'Homework & Tests',
    roles: ['student']
  },
  {
    id: 'notif_std_02',
    title: 'Upcoming Monthly Test Schedule',
    message: 'Monthly Term Comprehensive Assessment (Science) scheduled for 2026-05-30.',
    timestamp: '1 hour ago',
    read: false,
    type: 'academic',
    targetTab: 'homework_tests',
    sourceLabel: 'Homework & Tests',
    roles: ['student']
  },
  {
    id: 'notif_std_03',
    title: 'School Bus Approaching Stop',
    message: 'School Bus KA 09 AB 1234 is 10 minutes away from your pickup stop.',
    timestamp: '15 mins ago',
    read: false,
    type: 'transport',
    targetTab: 'safety',
    sourceLabel: 'Safety & Bus Tracker',
    roles: ['student']
  },
  {
    id: 'notif_std_04',
    title: 'New Quest Badge Unlocked',
    message: 'You are 1 quiz away from earning +100 XP bonus reward!',
    timestamp: '3 hours ago',
    read: true,
    type: 'academic',
    targetTab: 'achievements',
    sourceLabel: 'Gamified Quizzes & Badges',
    roles: ['student']
  },
  {
    id: 'notif_std_05',
    title: 'Daily Wellness Check-In Reminder',
    message: 'Take a minute to log how you feel today and try 4-7-8 breathing.',
    timestamp: '1 day ago',
    read: true,
    type: 'wellness',
    targetTab: 'wellness',
    sourceLabel: 'Mental Wellness',
    roles: ['student']
  },

  // PARENT NOTIFICATIONS
  {
    id: 'notif_prt_01',
    title: 'Academic Progress Report Updated',
    message: 'Aarav Sharma scored 47/50 (94%) in Periodic Unit Assessment 2 - Mathematics.',
    timestamp: '20 mins ago',
    read: false,
    type: 'academic',
    targetTab: 'academic_report',
    sourceLabel: 'Academic Progress Report',
    roles: ['parent']
  },
  {
    id: 'notif_prt_02',
    title: 'Term Fee Payment Reminder',
    message: '8th Standard Term II tuition fee ($1,050) invoice is ready for review & receipt.',
    timestamp: '2 hours ago',
    read: false,
    type: 'alert',
    targetTab: 'fees',
    sourceLabel: 'Fee Portal & Receipts',
    roles: ['parent']
  },
  {
    id: 'notif_prt_03',
    title: 'Child Bus GPS Telemetry Update',
    message: 'Bus Route 14 departed campus on time. Estimated arrival: 04:05 PM.',
    timestamp: '30 mins ago',
    read: false,
    type: 'transport',
    targetTab: 'safety',
    sourceLabel: 'Child Safety & Bus GPS',
    roles: ['parent']
  },
  {
    id: 'notif_prt_04',
    title: 'Child Wellness Diagnostic Available',
    message: 'Weekly emotional telemetry summary & parent guidance updated for Aarav.',
    timestamp: '5 hours ago',
    read: true,
    type: 'wellness',
    targetTab: 'wellness',
    sourceLabel: 'Child Wellness Pulse',
    roles: ['parent']
  },
  {
    id: 'notif_prt_05',
    title: 'New Message from Class Educator',
    message: 'Mrs. Ananya Sharma shared preparation tips for the upcoming mid-term exams.',
    timestamp: '1 day ago',
    read: true,
    type: 'message',
    targetTab: 'communication',
    sourceLabel: 'Teacher Connect & Circulars',
    roles: ['parent']
  },

  // TEACHER NOTIFICATIONS
  {
    id: 'notif_tch_01',
    title: 'Homework Submissions Received',
    message: '24/32 students submitted Linear Equations & Graphing Worksheet #3.',
    timestamp: '10 mins ago',
    read: false,
    type: 'academic',
    targetTab: 'homework_tests',
    sourceLabel: 'Homework & Tests',
    roles: ['teacher']
  },
  {
    id: 'notif_tch_02',
    title: 'Substitute Class Attendance Assigned',
    message: 'Class 5-B CT (Mrs. Rebecca Sterling) is on leave today. Please mark attendance.',
    timestamp: '35 mins ago',
    read: false,
    type: 'alert',
    targetTab: 'attendance_mgr',
    sourceLabel: 'Attendance Marker',
    roles: ['teacher']
  },
  {
    id: 'notif_tch_03',
    title: 'Unpublished Test Results Pending',
    message: 'Class Test: English Grammar is awaiting final review & publish to students.',
    timestamp: '2 hours ago',
    read: false,
    type: 'academic',
    targetTab: 'homework_tests',
    sourceLabel: 'Homework & Tests',
    roles: ['teacher']
  },
  {
    id: 'notif_tch_04',
    title: 'Parent Chat Inquiry',
    message: 'Priya Sharma asked about the syllabus coverage for Unit Test #3.',
    timestamp: '4 hours ago',
    read: true,
    type: 'message',
    targetTab: 'communication',
    sourceLabel: 'Parent Chat & Circulars',
    roles: ['teacher']
  },
  {
    id: 'notif_tch_05',
    title: 'Teacher Wellness Check-In',
    message: 'Weekly mindfulness session reminder for educators in Faculty Lounge.',
    timestamp: '1 day ago',
    read: true,
    type: 'wellness',
    targetTab: 'wellness',
    sourceLabel: 'Teacher Wellness',
    roles: ['teacher']
  },

  // ADMIN NOTIFICATIONS
  {
    id: 'notif_adm_01',
    title: 'Fleet Telemetry Alert: All Clear',
    message: 'All 42 school transport buses are active and operating within speed limits.',
    timestamp: '15 mins ago',
    read: false,
    type: 'transport',
    targetTab: 'safety',
    sourceLabel: 'Transport Fleet Monitor',
    roles: ['admin']
  },
  {
    id: 'notif_adm_02',
    title: 'Staff Leave & Substitution Summary',
    message: '2 Class Teachers on approved leave today. Relief coverage assigned.',
    timestamp: '45 mins ago',
    read: false,
    type: 'alert',
    targetTab: 'dashboard',
    sourceLabel: 'Admin Command Center',
    roles: ['admin']
  },
  {
    id: 'notif_adm_03',
    title: 'Circular Ready to Broadcast',
    message: 'Mid-Term Examination Schedule circular awaits institutional broadcast.',
    timestamp: '2 hours ago',
    read: false,
    type: 'message',
    targetTab: 'communication',
    sourceLabel: 'Broadcast Circulars',
    roles: ['admin']
  },
  {
    id: 'notif_adm_04',
    title: 'Gate Pass Audit Log Updated',
    message: 'Digital Gate Pass #GP-EDUPULSE-2026 verified and archived.',
    timestamp: '1 day ago',
    read: true,
    type: 'alert',
    targetTab: 'safety',
    sourceLabel: 'Transport Fleet Monitor',
    roles: ['admin']
  }
];

export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg_01',
    senderId: 'usr_tch_01',
    senderName: 'Dr. Marcus Thorne',
    senderAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    role: 'teacher',
    text: 'Hello Mrs. Vance, I wanted to compliment Alex on his outstanding physics lab submission this week. His analytical approach to wave functions was top-notch!',
    timestamp: 'Yesterday 04:15 PM'
  },
  {
    id: 'msg_02',
    senderId: 'usr_prt_01',
    senderName: 'Sarah Vance',
    senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    role: 'parent',
    text: 'Thank you so much Dr. Thorne! He spent quite a bit of time working on it. Is there any reading material you recommend for the upcoming mid-terms?',
    timestamp: 'Yesterday 05:00 PM'
  },
  {
    id: 'msg_03',
    senderId: 'usr_tch_01',
    senderName: 'Dr. Marcus Thorne',
    senderAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    role: 'teacher',
    text: 'Yes! Chapter 6 in the Advanced STEM e-book covers wave mechanics and thermodynamics. I have also shared study prompts with the AI assistant.',
    timestamp: 'Today 09:30 AM'
  }
];

export const MOCK_FACULTY: FacultyMember[] = [
  {
    id: 'fac_01',
    employeeId: 'TCH-2021-994',
    name: 'Mrs. Ananya Sharma',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    age: 34,
    phone: '+91 98112 33445',
    email: 'a.sharma@edusync.edu',
    degree: 'M.Sc. Applied Mathematics, B.Ed',
    yearsExperience: 8,
    isClassTeacherOf: '8th Standard - Section A',
    subjectsHandled: [
      { subject: 'Mathematics', classHandled: '8th Standard - A', status: 'Pending', completionPercent: 78 },
      { subject: 'Mathematics', classHandled: '8th Standard - B', status: 'Completed', completionPercent: 100 },
      { subject: 'Science (Physics)', classHandled: '9th Standard - A', status: 'Not Completed', completionPercent: 52 }
    ]
  },
  {
    id: 'fac_02',
    employeeId: 'TCH-2019-412',
    name: 'Dr. Marcus Thorne',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    age: 41,
    phone: '+91 98220 44110',
    email: 'm.thorne@edusync.edu',
    degree: 'Ph.D. Physics, M.Ed',
    yearsExperience: 14,
    isClassTeacherOf: '9th Standard - Section A',
    subjectsHandled: [
      { subject: 'Physics', classHandled: '8th Standard - A', status: 'Completed', completionPercent: 100 },
      { subject: 'Physics', classHandled: '10th Standard - A', status: 'Pending', completionPercent: 84 }
    ]
  },
  {
    id: 'fac_03',
    employeeId: 'TCH-2020-587',
    name: 'Mrs. Rebecca Sterling',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    age: 37,
    phone: '+91 98450 77231',
    email: 'r.sterling@edusync.edu',
    degree: 'M.Sc. Mathematics, B.Ed',
    yearsExperience: 11,
    isClassTeacherOf: '5th Standard - Section B',
    subjectsHandled: [
      { subject: 'Algebra & Geometry', classHandled: '5th Standard - B', status: 'Pending', completionPercent: 72 },
      { subject: 'Mathematics', classHandled: '7th Standard - A', status: 'Completed', completionPercent: 100 }
    ]
  },
  {
    id: 'fac_04',
    employeeId: 'TCH-2022-719',
    name: 'Ms. Clara Bennett',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    age: 29,
    phone: '+91 99001 66543',
    email: 'c.bennett@edusync.edu',
    degree: 'M.A. English Literature, B.Ed',
    yearsExperience: 5,
    subjectsHandled: [
      { subject: 'English Literature', classHandled: '8th Standard - A', status: 'Completed', completionPercent: 100 },
      { subject: 'Grammar & Composition', classHandled: '6th Standard - A', status: 'Not Completed', completionPercent: 48 }
    ]
  },
  {
    id: 'fac_05',
    employeeId: 'TCH-2017-205',
    name: 'Mr. David Zhang',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    age: 39,
    phone: '+91 97412 88309',
    email: 'd.zhang@edusync.edu',
    degree: 'M.Tech Computer Science',
    yearsExperience: 12,
    isClassTeacherOf: '7th Standard - Section A',
    subjectsHandled: [
      { subject: 'Computer Science', classHandled: '8th Standard - A', status: 'Completed', completionPercent: 100 },
      { subject: 'AI & Robotics Lab', classHandled: '9th Standard - A', status: 'Pending', completionPercent: 68 }
    ]
  }
];

export const MOCK_BUS_PASS: StudentBusPass = {
  passNumber: 'BP-2026-8A-0842',
  studentName: 'Aarav Sharma',
  rollNo: 'STD-2026-0842',
  grade: '8th Standard - Section A',
  routeNumber: 'Route 14',
  routeName: 'North Sector Express',
  busNumber: 'KA 09 AB 1234',
  boardingStop: 'Maple Street Circle (Vance Stop)',
  boardingTime: '07:45 AM',
  issuedDate: '2026-01-10',
  validUntil: '2026-12-31',
  inchargeName: 'Mr. Ramesh Kulkarni (Transport Incharge)',
  inchargePhone: '+91 98450 11220',
  driverName: 'Robert Jenkins',
  driverPhone: '+91 98450 38299'
};

export const WEEKLY_TIMETABLE: Record<string, TimetablePeriod[]> = {
  Monday: [
    { period: 1, time: '09:00 AM - 09:45 AM', durationHours: 0.75, subject: 'Mathematics', teacher: 'Mrs. Ananya Sharma', room: 'Room 201', className: '8th Standard - A', description: 'Quadratic equations, algebraic factoring, and word problem strategies.' },
    { period: 2, time: '09:45 AM - 10:30 AM', durationHours: 0.75, subject: 'Physics', teacher: 'Dr. Marcus Thorne', room: 'Room 305', className: '8th Standard - A', description: 'Newton’s Laws of Motion, inertia, momentum, and free-body diagrams.' },
    { period: 3, time: '10:45 AM - 11:30 AM', durationHours: 0.75, subject: 'English Literature', teacher: 'Ms. Clara Bennett', room: 'Room 102', className: '8th Standard - A', description: 'Prose comprehension, vocabulary building, and analytical essay writing.' },
    { period: 4, time: '11:30 AM - 12:15 PM', durationHours: 0.75, subject: 'Computer Science', teacher: 'Mr. David Zhang', room: 'Lab 2', className: '8th Standard - A', description: 'Python loops, conditional logic, and introductory algorithm design.' },
    { period: 5, time: '01:00 PM - 01:45 PM', durationHours: 0.75, subject: 'Social Studies', teacher: 'Dr. Harrison Ford', room: 'Room 104', className: '8th Standard - A', description: 'Industrial Revolution timeline, trade corridors, and civic governance.' },
    { period: 6, time: '01:45 PM - 02:30 PM', durationHours: 0.75, subject: 'Chemistry', teacher: 'Dr. Elena Rostova', room: 'Chem Lab', className: '8th Standard - A', description: 'Balancing chemical equations, acids, bases, and neutralization labs.' }
  ],
  Tuesday: [
    { period: 1, time: '09:00 AM - 09:45 AM', durationHours: 0.75, subject: 'Physics', teacher: 'Dr. Marcus Thorne', room: 'Room 305', className: '8th Standard - A', description: 'Universal law of gravitation, free fall numericals, and weight vs mass.' },
    { period: 2, time: '09:45 AM - 10:30 AM', durationHours: 0.75, subject: 'Mathematics', teacher: 'Mrs. Ananya Sharma', room: 'Room 201', className: '8th Standard - A', description: 'Linear equations, slope-intercept graphing, and intersection points.' },
    { period: 3, time: '10:45 AM - 11:30 AM', durationHours: 0.75, subject: 'Social Studies', teacher: 'Dr. Harrison Ford', room: 'Room 104', className: '8th Standard - A', description: 'World geography, maritime straits, and natural resource distribution.' },
    { period: 4, time: '11:30 AM - 12:15 PM', durationHours: 0.75, subject: 'English Literature', teacher: 'Ms. Clara Bennett', room: 'Room 102', className: '8th Standard - A', description: 'Shakespearean sonnets, poetic devices, meter, and rhyme analysis.' },
    { period: 5, time: '01:00 PM - 01:45 PM', durationHours: 0.75, subject: 'Chemistry', teacher: 'Dr. Elena Rostova', room: 'Chem Lab', className: '8th Standard - A', description: 'Periodic table trends, valency, and ionic vs covalent bonding.' },
    { period: 6, time: '01:45 PM - 02:30 PM', durationHours: 0.75, subject: 'Art & Craft', teacher: 'Ms. Meera Nair', room: 'Studio 1', className: '8th Standard - A', description: 'Perspective sketching, color theory, and creative design projects.' }
  ],
  Wednesday: [
    { period: 1, time: '09:00 AM - 09:45 AM', durationHours: 0.75, subject: 'Mathematics', teacher: 'Mrs. Ananya Sharma', room: 'Room 201', className: '8th Standard - A', description: 'Triangles, congruence theorems, and Pythagoras theorem proofs.' },
    { period: 2, time: '09:45 AM - 10:30 AM', durationHours: 0.75, subject: 'Computer Science', teacher: 'Mr. David Zhang', room: 'Lab 2', className: '8th Standard - A', description: 'Functions, debugging exercises, and mini web-app logic.' },
    { period: 3, time: '10:45 AM - 11:30 AM', durationHours: 0.75, subject: 'Chemistry', teacher: 'Dr. Elena Rostova', room: 'Chem Lab', className: '8th Standard - A', description: 'Redox reactions and hands-on pH indicator lab experiment.' },
    { period: 4, time: '11:30 AM - 12:15 PM', durationHours: 0.75, subject: 'English Literature', teacher: 'Ms. Clara Bennett', room: 'Room 102', className: '8th Standard - A', description: 'Grammar drills: direct & indirect speech, clauses, and editing.' },
    { period: 5, time: '01:00 PM - 01:45 PM', durationHours: 0.75, subject: 'Physics', teacher: 'Dr. Marcus Thorne', room: 'Room 305', className: '8th Standard - A', description: 'Work, energy, power theorems, and conservation of mechanical energy.' },
    { period: 6, time: '01:45 PM - 02:30 PM', durationHours: 0.75, subject: 'Physical Education', teacher: 'Coach Vikram', room: 'Ground', className: '8th Standard - A', description: 'Athletics, teamwork drills, flexibility, and fitness assessment.' }
  ],
  Thursday: [
    { period: 1, time: '09:00 AM - 09:45 AM', durationHours: 0.75, subject: 'English Literature', teacher: 'Ms. Clara Bennett', room: 'Room 102', className: '8th Standard - A', description: 'Debate skills, persuasive speech structure, and oral presentation.' },
    { period: 2, time: '09:45 AM - 10:30 AM', durationHours: 0.75, subject: 'Mathematics', teacher: 'Mrs. Ananya Sharma', room: 'Room 201', className: '8th Standard - A', description: 'Polynomial division, remainder theorem, and factor theorem practice.' },
    { period: 3, time: '10:45 AM - 11:30 AM', durationHours: 0.75, subject: 'Physics', teacher: 'Dr. Marcus Thorne', room: 'Room 305', className: '8th Standard - A', description: 'Wave optics, reflection/refraction laws, and ray diagram labs.' },
    { period: 4, time: '11:30 AM - 12:15 PM', durationHours: 0.75, subject: 'Social Studies', teacher: 'Dr. Harrison Ford', room: 'Room 104', className: '8th Standard - A', description: 'Modern constitutional rights, parliamentary systems, and case studies.' },
    { period: 5, time: '01:00 PM - 01:45 PM', durationHours: 0.75, subject: 'Computer Science', teacher: 'Mr. David Zhang', room: 'Lab 2', className: '8th Standard - A', description: 'HTML/CSS structure and interactive student project workshop.' },
    { period: 6, time: '01:45 PM - 02:30 PM', durationHours: 0.75, subject: 'Library & Research', teacher: 'Ms. Harper', room: 'Library', className: '8th Standard - A', description: 'Independent reading, research citation skills, and wellness check-ins.' }
  ],
  Friday: [
    { period: 1, time: '09:00 AM - 09:45 AM', durationHours: 0.75, subject: 'Chemistry', teacher: 'Dr. Elena Rostova', room: 'Chem Lab', className: '8th Standard - A', description: 'Carbon compounds basics, combustion, and everyday materials.' },
    { period: 2, time: '09:45 AM - 10:30 AM', durationHours: 0.75, subject: 'Social Studies', teacher: 'Dr. Harrison Ford', room: 'Room 104', className: '8th Standard - A', description: 'Map labeling workshop and historical source interpretation.' },
    { period: 3, time: '10:45 AM - 11:30 AM', durationHours: 0.75, subject: 'Mathematics', teacher: 'Mrs. Ananya Sharma', room: 'Room 201', className: '8th Standard - A', description: 'Weekly problem-solving clinic, mock quiz review, and doubt clearing.' },
    { period: 4, time: '11:30 AM - 12:15 PM', durationHours: 0.75, subject: 'Physics', teacher: 'Dr. Marcus Thorne', room: 'Room 305', className: '8th Standard - A', description: 'Sound waves, frequency, amplitude, and acoustic lab demo.' },
    { period: 5, time: '01:00 PM - 01:45 PM', durationHours: 0.75, subject: 'English Literature', teacher: 'Ms. Clara Bennett', room: 'Room 102', className: '8th Standard - A', description: 'Creative writing workshop and weekly grammar quiz.' },
    { period: 6, time: '01:45 PM - 02:30 PM', durationHours: 0.75, subject: 'Science Club / STEM', teacher: 'Mr. David Zhang', room: 'Maker Lab', className: '8th Standard - A', description: 'Hands-on robotics kit assembly and group innovation challenges.' }
  ]
};

export function generateDefaultAttendanceCalendar(year: number, monthIndex: number): Record<string, DailyAttendanceRecord> {
  const records: Record<string, DailyAttendanceRecord> = {};
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const basePeriods = [
    { period: 1, time: '09:00 AM', subject: 'Mathematics', teacher: 'Mrs. Ananya Sharma' },
    { period: 2, time: '09:45 AM', subject: 'Physics', teacher: 'Dr. Marcus Thorne' },
    { period: 3, time: '10:45 AM', subject: 'English', teacher: 'Ms. Clara Bennett' },
    { period: 4, time: '11:30 AM', subject: 'Computer Science', teacher: 'Mr. David Zhang' },
    { period: 5, time: '01:00 PM', subject: 'Social Studies', teacher: 'Dr. Harrison Ford' },
    { period: 6, time: '01:45 PM', subject: 'Chemistry', teacher: 'Dr. Elena Rostova' }
  ];

  const today = new Date();

  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(year, monthIndex, d);
    const dow = dt.getDay();
    if (dow === 0 || dow === 6) continue; // skip weekends
    if (year === today.getFullYear() && monthIndex === today.getMonth() && d > today.getDate()) continue;

    const key = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isAbsentDay = d === 9 || d === 18;
    const isPartialDay = d === 14;

    records[key] = {
      date: key,
      status: isAbsentDay ? 'absent' : isPartialDay ? 'late' : 'present',
      note: isAbsentDay
        ? (d === 9 ? 'Mild fever (Medical note approved)' : 'Family appointment (Leave approved)')
        : isPartialDay
        ? 'Arrived late — missed Period 1'
        : 'Present for all scheduled periods',
      periods: basePeriods.map(p => ({
        ...p,
        status: isAbsentDay ? 'absent' : isPartialDay && p.period === 1 ? 'absent' : 'present'
      }))
    };
  }
  return records;
}
