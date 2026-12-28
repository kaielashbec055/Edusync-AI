// ============================================================================
// EduPulse ERP — API Client & Integration Layer
// Connects React/Vite Frontend to Node.js/Express/Prisma Backend
// Base URL: http://localhost:5000/api/v1
// ============================================================================

import {
  UserProfile,
  UserRole,
  SubjectGrade,
  Assignment,
  AchievementBadge,
  ChildInfo,
  StrugglingStudentAlert,
  BusTrackingInfo,
  DigitalGatePass,
  EmergencyAlert,
  CircularAnnouncement,
  NotificationItem,
  ChatMessage,
  MoodEntry
} from '../types';

import {
  MOCK_USERS,
  MOCK_STUDENT_SUBJECTS,
  MOCK_ASSIGNMENTS,
  MOCK_BADGES,
  MOCK_CHILDREN,
  MOCK_RISK_ALERTS,
  MOCK_BUS_TRACKER,
  MOCK_GATE_PASSES,
  MOCK_EMERGENCY_ALERTS,
  MOCK_CIRCULARS,
  MOCK_NOTIFICATIONS,
  MOCK_CHAT_MESSAGES,
  MOCK_MOOD_ENTRIES
} from '../mockData/mockData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

export function getAccessToken(): string | null {
  return localStorage.getItem('edupulse_access_token');
}

export function setAccessToken(token: string) {
  localStorage.setItem('edupulse_access_token', token);
}

export function setRefreshToken(token: string) {
  localStorage.setItem('edupulse_refresh_token', token);
}

export function clearTokens() {
  localStorage.removeItem('edupulse_access_token');
  localStorage.removeItem('edupulse_refresh_token');
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any[];
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAccessToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {})
  };

  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers
    });

    const body: ApiResponse<T> = await res.json();
    if (!body.success) {
      throw new Error(body.message || 'API request failed');
    }
    return body.data as T;
  } catch (err: any) {
    console.warn(`[API] Server offline or fetch failed for ${path}. Using fallback handler:`, err?.message);
    throw err;
  }
}

// ---------------------------------------------------------------------------
// 1. AUTH API
// ---------------------------------------------------------------------------

export async function loginApi(email: string, password?: string, role?: UserRole): Promise<{ user: UserProfile; accessToken: string }> {
  try {
    const data = await apiFetch<{ user: UserProfile; tokens: { accessToken: string; refreshToken: string } }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: password || 'Password123!', role })
    });
    setAccessToken(data.tokens.accessToken);
    setRefreshToken(data.tokens.refreshToken);
    return { user: data.user, accessToken: data.tokens.accessToken };
  } catch {
    // Local Dev Fallback if backend server is not running
    const roleKey: UserRole = role || (
      (email.includes('alex') || email.includes('aarav') || email.includes('student')) ? 'student' :
      (email.includes('sarah') || email.includes('priya') || email.includes('parent')) ? 'parent' :
      (email.includes('thorne') || email.includes('teacher') || email.includes('sharma')) ? 'teacher' : 'admin'
    );
    const fallbackUser = MOCK_USERS[roleKey];
    setAccessToken('mock_access_token_' + roleKey);
    return { user: fallbackUser, accessToken: 'mock_access_token_' + roleKey };
  }
}

export async function getMeApi(): Promise<UserProfile> {
  try {
    return await apiFetch<UserProfile>('/auth/me');
  } catch {
    return MOCK_USERS['student'];
  }
}

// ---------------------------------------------------------------------------
// 2. STUDENT API
// ---------------------------------------------------------------------------

export async function getStudentSubjectsApi(): Promise<SubjectGrade[]> {
  try {
    return await apiFetch<SubjectGrade[]>('/students/me/subjects');
  } catch {
    return MOCK_STUDENT_SUBJECTS;
  }
}

export async function getStudentAssignmentsApi(): Promise<Assignment[]> {
  try {
    return await apiFetch<Assignment[]>('/students/me/assignments');
  } catch {
    return MOCK_ASSIGNMENTS;
  }
}

export async function submitAssignmentApi(id: string): Promise<any> {
  try {
    return await apiFetch(`/students/me/assignments/${id}/submit`, { method: 'POST' });
  } catch {
    return { success: true };
  }
}

export async function getStudentBadgesApi(): Promise<AchievementBadge[]> {
  try {
    return await apiFetch<AchievementBadge[]>('/students/me/badges');
  } catch {
    return MOCK_BADGES;
  }
}

// ---------------------------------------------------------------------------
// 3. PARENT API
// ---------------------------------------------------------------------------

export async function getParentChildrenApi(): Promise<ChildInfo[]> {
  try {
    return await apiFetch<ChildInfo[]>('/parents/me/children');
  } catch {
    return MOCK_CHILDREN;
  }
}

// ---------------------------------------------------------------------------
// 4. SAFETY & TRANSPORT API
// ---------------------------------------------------------------------------

export async function getBusTrackingInfoApi(busId?: string): Promise<BusTrackingInfo> {
  try {
    return await apiFetch<BusTrackingInfo>(`/safety/bus/${busId || 'BUS-14'}`);
  } catch {
    return MOCK_BUS_TRACKER;
  }
}

export async function getGatePassesApi(): Promise<DigitalGatePass[]> {
  try {
    return await apiFetch<DigitalGatePass[]>('/safety/gate-passes');
  } catch {
    return MOCK_GATE_PASSES;
  }
}

export async function createGatePassApi(payload: Partial<DigitalGatePass>): Promise<DigitalGatePass> {
  try {
    return await apiFetch<DigitalGatePass>('/safety/gate-passes', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  } catch {
    const newPass: DigitalGatePass = {
      id: `pass_${Date.now()}`,
      studentName: payload.studentName || 'Alex Vance',
      studentId: payload.studentId || 'usr_std_01',
      parentName: payload.parentName || 'Sarah Vance',
      reason: payload.reason || 'Medical Leave',
      date: payload.date || new Date().toISOString().split('T')[0],
      timeOut: payload.timeOut || '01:30 PM',
      status: 'approved',
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GATEPASS-APPROVED-88219',
      pickupPerson: payload.pickupPerson || 'Sarah Vance (Parent)'
    };
    return newPass;
  }
}

export async function getEmergencyAlertsApi(): Promise<EmergencyAlert[]> {
  try {
    return await apiFetch<EmergencyAlert[]>('/safety/emergency-alerts');
  } catch {
    return MOCK_EMERGENCY_ALERTS;
  }
}

export async function createEmergencyAlertApi(payload: Partial<EmergencyAlert>): Promise<EmergencyAlert> {
  try {
    return await apiFetch<EmergencyAlert>('/safety/emergency-alerts', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  } catch {
    const newAlert: EmergencyAlert = {
      id: `sos_${Date.now()}`,
      type: payload.type || 'medical',
      title: payload.title || 'URGENT SOS ALERT',
      message: payload.message || 'Campus emergency alert triggered.',
      issuedBy: payload.issuedBy || 'System Admin',
      timestamp: 'Just now',
      status: 'active',
      severity: payload.severity || 'critical'
    };
    return newAlert;
  }
}

// ---------------------------------------------------------------------------
// 5. WELLNESS API
// ---------------------------------------------------------------------------

export async function getMoodEntriesApi(): Promise<MoodEntry[]> {
  try {
    return await apiFetch<MoodEntry[]>('/wellness/mood');
  } catch {
    return MOCK_MOOD_ENTRIES;
  }
}

export async function createMoodEntryApi(payload: Partial<MoodEntry>): Promise<MoodEntry> {
  try {
    return await apiFetch<MoodEntry>('/wellness/mood', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  } catch {
    const newEntry: MoodEntry = {
      id: `mood_${Date.now()}`,
      date: payload.date || new Date().toISOString().split('T')[0],
      score: payload.score || 4,
      tags: payload.tags || ['Daily Check-in'],
      note: payload.note
    };
    return newEntry;
  }
}

export async function getRiskAlertsApi(): Promise<StrugglingStudentAlert[]> {
  try {
    return await apiFetch<StrugglingStudentAlert[]>('/wellness/risk-alerts');
  } catch {
    return MOCK_RISK_ALERTS;
  }
}

// ---------------------------------------------------------------------------
// 6. COMMUNICATION API
// ---------------------------------------------------------------------------

export async function getAnnouncementsApi(): Promise<CircularAnnouncement[]> {
  try {
    const res = await apiFetch<{ items: CircularAnnouncement[] }>('/communication/announcements');
    return res.items || [];
  } catch {
    return MOCK_CIRCULARS;
  }
}

export async function getNotificationsApi(): Promise<NotificationItem[]> {
  try {
    return await apiFetch<NotificationItem[]>('/communication/notifications');
  } catch {
    return MOCK_NOTIFICATIONS;
  }
}

export async function markNotificationReadApi(id: string): Promise<any> {
  try {
    return await apiFetch(`/communication/notifications/${id}/read`, { method: 'PATCH' });
  } catch {
    return { success: true };
  }
}

// ---------------------------------------------------------------------------
// 7. AI ASSISTANT API
// ---------------------------------------------------------------------------

export async function sendAiChatApi(prompt: string, userRole: UserRole): Promise<{ text: string; suggestedActions?: string[] }> {
  try {
    return await apiFetch<{ text: string; suggestedActions?: string[] }>('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ prompt, role: userRole })
    });
  } catch {
    const query = prompt.toLowerCase().trim();

    // 1. Photosynthesis & Biology
    if (query.includes('photosynthesis') || query.includes('plant') || query.includes('leaf') || query.includes('chlorophyll')) {
      return {
        text: `🌱 **Photosynthesis Explained Step-by-Step**:\n\nPhotosynthesis is the fundamental biological process where green plants convert solar energy into chemical food energy.\n\n1. **Inputs Needed**: Sunlight + Carbon Dioxide (CO₂) + Water (H₂O)\n2. **Chemical Formula**: 6CO₂ + 6H₂O + Sunlight ➔ C₆H₁₂O₆ (Glucose) + 6O₂ (Oxygen)\n3. **Where It Happens**: Inside the **Chloroplasts** using green chlorophyll pigment.\n4. **Why It Matters**: It supplies oxygen for human and animal respiration and forms the base of Earth's food chain!`,
        suggestedActions: ['Take Science Quiz', 'Cell Structure Notes', 'Contact Educator']
      };
    }

    // 2. Physics, Gravity & Motion
    if (query.includes('physics') || query.includes('newton') || query.includes('gravity') || query.includes('motion') || query.includes('force')) {
      return {
        text: `⚡ **Physics & Laws of Motion Detailed Explanation**:\n\n• **Gravity**: The universal attractive force between objects with mass. Acceleration due to gravity on Earth is **g = 9.8 m/s²**.\n• **Newton's First Law**: Objects stay in motion or rest unless acted on by net external force.\n• **Newton's Second Law**: **Force = Mass × Acceleration (F = m · a)**\n• **Newton's Third Law**: For every action, there is an equal and opposite reaction.\n\n📚 **Practice Tip**: Next Physics test is coming up in Period 2 (Room 305)!`,
        suggestedActions: ['Solve Motion Equations', 'View Class Timetable', 'Ask Dr. Thorne']
      };
    }

    // 3. Math & Equation Solving
    if (query.includes('math') || query.includes('solve') || query.includes('equation') || query.includes('+') || query.includes('-') || query.includes('*') || query.includes('/') || query.includes('fraction') || query.includes('algebra')) {
      // Try parsing numeric patterns if any equation was entered
      const eqMatch = prompt.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/);
      let solutionStr = '';
      if (eqMatch) {
        const n1 = parseFloat(eqMatch[1]);
        const op = eqMatch[2];
        const n2 = parseFloat(eqMatch[3]);
        let res = 0;
        if (op === '+') res = n1 + n2;
        if (op === '-') res = n1 - n2;
        if (op === '*') res = n1 * n2;
        if (op === '/') res = n2 !== 0 ? n1 / n2 : 0;
        solutionStr = `\n\n🔢 **Instant Calculation**: ${n1} ${op} ${n2} = **${res}**`;
      }

      return {
        text: `📐 **Step-by-Step Math Solution & Explanation**:${solutionStr}\n\n1. **Identify Given Info**: Separate known constants from unknown variables.\n2. **Order of Operations (PEMDAS/BODMAS)**: Parentheses ➔ Exponents ➔ Multiplication/Division ➔ Addition/Subtraction.\n3. **Isolate Variable**: Apply inverse operations on both sides to solve for 'x'.\n\n🎯 **Active Quest**: Complete 3 Math Quizzes in the Learning Module for **+100 XP**!`,
        suggestedActions: ['Play Math Quest', 'Submit Assignment', 'Ask AI Buddy']
      };
    }

    // 4. Homework, Tests & AI Drafts
    if (query.includes('homework') || query.includes('assignment') || query.includes('test') || query.includes('draft') || query.includes('quiz') || query.includes('syllabus')) {
      if (userRole === 'teacher') {
        return {
          text: `📝 **Teacher Homework & AI Test Draft Guide**:\n\n• Go to **Homework & Tests** in the Menu to track student submissions (` + '`Completed / Pending / Overdue`' + `).\n• Use the **AI Draft Generator** tab to enter any topic prompt and instantly build editable MCQ, Short Answer, and Analytical questions.\n• Click **Publish to Students** to push homework or test drafts directly to Student Dashboards.`,
          suggestedActions: ['Generate Math draft prompt', 'Check class attendance', 'View parent messages']
        };
      }
      if (userRole === 'parent') {
        return {
          text: `📊 **Child Homework & Test Summary**:\n\n• Open **Academic Progress Report** from the Menu for subject-wise homework completion, test scores, teacher remarks, and downloadable monthly PDF reports.\n• Unpublished test scores remain hidden until verified by the subject teacher.`,
          suggestedActions: ['Check child attendance', 'View fee portal', 'Child wellness summary']
        };
      }
      return {
        text: `📚 **Homework & Tests Hub Summary**:\n\n• You can track all **Pending**, **Submitted**, and **Overdue** homework right on the Student Dashboard columns or inside **Homework & Tests**.\n• Tests are organized by category: *Class Test, Unit Test, Weekly Test, Monthly Test, Home Test, Model Exam, and Internal Assessment*.\n• Click any **Pending Homework** card to open the floating quick-submit window!`,
        suggestedActions: ['Explain Photosynthesis', 'Help with Math equations', 'Show my attendance']
      };
    }

    // 5. Wellness & Diagnostics
    if (query.includes('mood') || query.includes('stress') || query.includes('wellness') || query.includes('sad') || query.includes('down') || query.includes('anxious')) {
      if (userRole === 'teacher') {
        return {
          text: `💜 **Teacher Wellness Support**:\n\nTeaching carries heavy cognitive load. Visit **Teacher Wellness Hub** in the Menu to log your confidential check-in, practice 4-7-8 guided breathing, or connect privately with faculty wellness counselor Ms. Harper.`,
          suggestedActions: ['Check class attendance', 'Generate a quick test draft']
        };
      }
      if (userRole === 'parent') {
        return {
          text: `💜 **Child Wellness Diagnostic Summary**:\n\nOpen **Child Wellness Pulse** in the Menu to view root-cause emotional diagnostics (exam pressure, sleep, peer friction), AI assessment notes, and recommended parent actions.`,
          suggestedActions: ['Academic progress report', 'Contact class teacher']
        };
      }
      return {
        text: `💜 **Mental Wellness Check-In**:\n\nIt's totally okay to feel overwhelmed before tests! Try a **4-7-8 breathing cycle** in the **Mental Wellness** section (inhale 4s, hold 7s, exhale 8s) or message Counselor Ms. Harper confidentially.`,
        suggestedActions: ['Show homework tasks', 'Explain study tips']
      };
    }

    // 6. Bus Pass (Student) & Bus Tracking + Help Contacts (Parent/Admin)
    if (query.includes('bus') || query.includes('pass') || query.includes('eta') || query.includes('route') || query.includes('driver') || query.includes('incharge') || query.includes('validity')) {
      if (userRole === 'student') {
        return {
          text: `🪪 **Your Digital School Bus Pass**:\n\n• **Pass Number**: BP-2026-8A-0842\n• **Validity Date**: Valid until **2026-12-31** (ACTIVE)\n• **Bus & Route**: KA 09 AB 1234 — Route 14 (North Sector Express)\n• **Boarding Stop**: Maple Street Circle (07:45 AM)\n\nIf the validity date crosses today, an automatic **Expiry Intimation** alert appears with renewal contact details.`,
          suggestedActions: ['Open Bus Pass', 'Open Timetable', 'Open Attendance Calendar']
        };
      }
      return {
        text: `🚌 **Live Bus Status & Help Contacts**:\n\n• **Bus**: KA 09 AB 1234 (Route 14 — North Sector Express)\n• **Status**: On Time • ETA ~8–10 mins\n• **Bus Incharge**: Mr. Ramesh Kulkarni (**+91 98450 11220**)\n• **Bus Driver**: Robert Jenkins (**+91 98450 38299**)`,
        suggestedActions: ['Open Timetable', 'Open Attendance Calendar']
      };
    }

    // 6b. Faculty & Subject Handling Status
    if (query.includes('faculty') || query.includes('syllabus') || query.includes('degree') || query.includes('experience') || query.includes('handling status')) {
      return {
        text: `👩‍🏫 **Faculty & Subject Handling Status**:\n\n• **Admin** can open **Faculty & Syllabus** in the Menu to inspect every teacher's age, phone number, degree, years of experience, handled classes/subjects, and status (**Completed / Pending / Not Completed**).\n• **Teachers** can update their own subject handling status right on the **Teacher Dashboard**, and it syncs live to Admin!`,
        suggestedActions: userRole === 'admin' ? ['Open Faculty Directory', 'Open Timetable'] : ['Open Timetable', 'Open Attendance Calendar']
      };
    }

    // 6c. Weekly Timetable, Periods & Hours
    if (query.includes('timetable') || query.includes('period') || query.includes('hours') || query.includes('week')) {
      return {
        text: `🗓️ **Weekly Timetable Overview (Monday – Friday)**:\n\n• **Student / Parent View**: **30 periods / week** (**22.5 hours / week** — 45 mins each), with clear subject descriptions explaining what is studied in every class.\n• **Teacher View**: Toggle between **My Subject Periods** (only subjects you handle) and **Class Teacher (Full)** timetable!`,
        suggestedActions: ['Open Timetable', 'Open Attendance Calendar']
      };
    }

    // 7. Attendance & Substitute CT Leave
    if (query.includes('attendance') || query.includes('present') || query.includes('absent') || query.includes('leave') || query.includes('substitute')) {
      if (userRole === 'teacher') {
        return {
          text: `✅ **Teacher Attendance Marker Guide**:\n\n• Open **Attendance Marker** in the Menu.\n• Switch between **Class Teacher Mode** (mark your own class or choose **Other Class — CT Leave Coverage** when another CT is absent) and **Subject Teacher Mode** (period-wise marking).\n• Live Total, Present, Absent, and % counts update instantly.`,
          suggestedActions: ['Open Homework & Tests', 'Track student submissions']
        };
      }
      return {
        text: `✅ **Attendance Telemetry Report**:\n\n• **Student**: Aarav Sharma (8th Standard - Section A)\n• **Today's Status**: PRESENT (Gate Pass QR scanned at 08:15 AM)\n• **Overall Attendance**: **95% Present** (114 of 120 working days)\n• Open **Attendance** in the Menu (or under **Academic Progress Report** for parents) to expand month-by-month, subject-wise, and leave dropdowns.`,
        suggestedActions: ['View homework summary', 'Track bus location']
      };
    }

    // 8. Schedule & Timetable
    if (query.includes('schedule') || query.includes('timetable') || query.includes('class') || query.includes('today')) {
      return {
        text: `📅 **Today's Class Schedule**:\n\n1. 📐 **Math**: 09:00 AM - 10:00 AM (Room 201)\n2. 🧪 **Science**: 10:15 AM - 11:15 AM (Room 305)\n3. 📚 **English**: 11:30 AM - 12:30 PM (Room 102)\n4. 🎨 **Art & Craft**: 01:30 PM - 02:30 PM (Room 204)\n5. 🏛️ **History**: 03:00 PM - 04:00 PM (Room 101)`,
        suggestedActions: ['View homework tasks', 'Check attendance']
      };
    }

    // 9. Multi-Child Standard Fee & Payments
    if (query.includes('fee') || query.includes('pay') || query.includes('tuition') || query.includes('cost') || query.includes('receipt')) {
      return {
        text: `💳 **Standard-Based Fee Portal Summary**:\n\n• **8th Standard (Aarav Sharma)**: $1,050 Term II Tuition & Lab Fees (Pending)\n• **5th Standard (Maya Sharma)**: $880 Term II Schedule (Paid ✓)\n• **2nd Standard**: $630 Term II Schedule\n\nOpen **Fee Portal & Receipts** in the Menu to switch children and download printable receipts.`,
        suggestedActions: ['Check academic progress', 'Track bus location']
      };
    }

    // 10. Language Change Help
    if (query.includes('language') || query.includes('hindi') || query.includes('telugu') || query.includes('tamil') || query.includes('malayalam') || query.includes('translate')) {
      return {
        text: `🌐 **Multi-Language Support**:\n\nYou can switch the entire EduSync AI site between **English, Telugu (తెలుగు), Hindi (हिन्दी), Tamil (தமிழ்), and Malayalam (മലയാളം)** from **Settings → Language & Region** or using the language selector on the Landing Page.`,
        suggestedActions: ['Homework summary', 'Show attendance']
      };
    }

    // 8. General Dynamic Query Explanation Handler for ALL other topics
    const cleanTopic = prompt.replace(/explain|what is|how to|can you|tell me about|help me with/gi, '').trim();
    const topicCapitalized = cleanTopic.charAt(0).toUpperCase() + cleanTopic.slice(1);

    return {
      text: `💡 **EduSync AI Explanation for "${topicCapitalized || prompt}"**:\n\nHere is a clear breakdown of **${topicCapitalized || prompt}**:\n\n1. **Core Concept**: ${topicCapitalized || prompt} is a key subject topic. It involves understanding underlying principles, step-by-step logic, and real-world application.\n2. **Key Takeaway**: Breaking down complex topics into smaller components makes them easier to master.\n3. **Study Strategy**: Review class notes, practice sample questions, or ask your educator (Mrs. Sharma / Dr. Thorne) for tailored guidance.\n\nNeed further clarification on this topic? Feel free to ask a follow-up question!`,
      suggestedActions: [`More on ${topicCapitalized || 'this topic'}`, 'Contact Educator', 'Take Practice Quiz']
    };
  }
}
