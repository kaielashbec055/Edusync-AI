import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../../context/AppContext';
import {
  CheckSquare,
  Users,
  BookOpen,
  UserCheck,
  UserX,
  Clock,
  CheckCircle2,
  Calendar,
  AlertCircle,
  RefreshCw,
  ShieldCheck,
  ArrowRightLeft
} from 'lucide-react';

interface RosterStudent {
  id: string;
  name: string;
  roll: string;
  avatar: string;
}

const MY_CLASS_ROSTER: RosterStudent[] = [
  { id: 'std_101', name: 'Aarav Sharma', roll: '8A-01', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' },
  { id: 'std_102', name: 'Diya Patel', roll: '8A-02', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80' },
  { id: 'std_103', name: 'Vivaan Singh', roll: '8A-03', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
  { id: 'std_104', name: 'Ananya Gupta', roll: '8A-04', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&auto=format&fit=crop&q=80' },
  { id: 'std_105', name: 'Rohan Nair', roll: '8A-05', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&auto=format&fit=crop&q=80' },
  { id: 'std_106', name: 'Meera Krishnan', roll: '8A-06', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' },
  { id: 'std_107', name: 'Kabir Mehta', roll: '8A-07', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' },
  { id: 'std_108', name: 'Ishita Rao', roll: '8A-08', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80' }
];

const OTHER_CLASSES: {
  id: string;
  label: string;
  absentCT: string;
  leaveStatus: string;
  students: RosterStudent[];
}[] = [
  {
    id: 'cls_5b',
    label: '5th Standard - Section B',
    absentCT: 'Mrs. Rebecca Sterling',
    leaveStatus: 'Medical Leave (1 Day)',
    students: [
      { id: 'o5_1', name: 'Maya Sharma', roll: '5B-01', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80' },
      { id: 'o5_2', name: 'Arjun Verma', roll: '5B-02', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { id: 'o5_3', name: 'Sana Khan', roll: '5B-03', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&auto=format&fit=crop&q=80' },
      { id: 'o5_4', name: 'Dev Patel', roll: '5B-04', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&auto=format&fit=crop&q=80' },
      { id: 'o5_5', name: 'Nisha Iyer', roll: '5B-05', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' },
      { id: 'o5_6', name: 'Karthik Reddy', roll: '5B-06', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 'cls_7a',
    label: '7th Standard - Section A',
    absentCT: 'Mr. David Zhang',
    leaveStatus: 'Personal Leave (2 Days)',
    students: [
      { id: 'o7_1', name: 'Tanvi Joshi', roll: '7A-01', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80' },
      { id: 'o7_2', name: 'Siddharth Menon', roll: '7A-02', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { id: 'o7_3', name: 'Priyanka Das', roll: '7A-03', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80' },
      { id: 'o7_4', name: 'Vikram Kulkarni', roll: '7A-04', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&auto=format&fit=crop&q=80' },
      { id: 'o7_5', name: 'Aditi Kapoor', roll: '7A-05', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 'cls_9c',
    label: '9th Standard - Section C',
    absentCT: 'Dr. Harrison Ford',
    leaveStatus: 'Academic Conference (3 Days)',
    students: [
      { id: 'o9_1', name: 'Nikhil Bansal', roll: '9C-01', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' },
      { id: 'o9_2', name: 'Shreya Chatterjee', roll: '9C-02', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' },
      { id: 'o9_3', name: 'Harshvardhan Rao', roll: '9C-03', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { id: 'o9_4', name: 'Kavya Subramanian', roll: '9C-04', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80' }
    ]
  }
];

const SUBJECT_PERIODS = [
  { id: 'p1', period: 'Period 1 (09:00 - 09:45 AM)', className: '8th Standard - A', subject: 'Mathematics' },
  { id: 'p3', period: 'Period 3 (10:45 - 11:30 AM)', className: '8th Standard - B', subject: 'Mathematics' },
  { id: 'p5', period: 'Period 5 (01:30 - 02:15 PM)', className: '9th Standard - A', subject: 'Science (Physics)' }
];

type StatusType = 'present' | 'absent';

export const AttendanceMarker: React.FC = () => {
  const { user, addNotification, recordPeriodAttendance } = useApp();
  const [teacherMode, setTeacherMode] = useState<'class_teacher' | 'subject_teacher'>('class_teacher');
  const [ctScope, setCtScope] = useState<'my_class' | 'other_class'>('my_class');
  const [selectedCtPeriod, setSelectedCtPeriod] = useState<number>(1);

  // Date & Substitute coverage controls
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedOtherClassId, setSelectedOtherClassId] = useState(OTHER_CLASSES[0].id);
  const [coverageDuration, setCoverageDuration] = useState('1 Day (Today)');
  const [coverageNote, setCoverageNote] = useState('Previous CT on leave — relief attendance coverage');

  // Subject Teacher controls
  const [selectedPeriodId, setSelectedPeriodId] = useState(SUBJECT_PERIODS[0].id);

  // Attendance Maps
  const [myClassAttendance, setMyClassAttendance] = useState<Record<string, StatusType>>({
    std_101: 'present', std_102: 'present', std_103: 'present', std_104: 'present',
    std_105: 'absent', std_106: 'present', std_107: 'present', std_108: 'present'
  });
  const [otherClassAttendance, setOtherClassAttendance] = useState<Record<string, Record<string, StatusType>>>({});
  const [subjectAttendance, setSubjectAttendance] = useState<Record<string, Record<string, StatusType>>>({});
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const activeOtherClass = OTHER_CLASSES.find(c => c.id === selectedOtherClassId) || OTHER_CLASSES[0];
  const activePeriod = SUBJECT_PERIODS.find(p => p.id === selectedPeriodId) || SUBJECT_PERIODS[0];

  const getActiveRoster = (): RosterStudent[] => {
    if (teacherMode === 'class_teacher') {
      return ctScope === 'my_class' ? MY_CLASS_ROSTER : activeOtherClass.students;
    }
    return MY_CLASS_ROSTER;
  };

  const getStudentStatus = (studentId: string): StatusType => {
    if (teacherMode === 'class_teacher') {
      if (ctScope === 'my_class') return myClassAttendance[studentId] || 'present';
      return otherClassAttendance[selectedOtherClassId]?.[studentId] || 'present';
    }
    return subjectAttendance[selectedPeriodId]?.[studentId] || 'present';
  };

  const setStudentStatus = (studentId: string, status: StatusType) => {
    if (teacherMode === 'class_teacher') {
      if (ctScope === 'my_class') {
        setMyClassAttendance(prev => ({ ...prev, [studentId]: status }));
      } else {
        setOtherClassAttendance(prev => ({
          ...prev,
          [selectedOtherClassId]: { ...(prev[selectedOtherClassId] || {}), [studentId]: status }
        }));
      }
    } else {
      setSubjectAttendance(prev => ({
        ...prev,
        [selectedPeriodId]: { ...(prev[selectedPeriodId] || {}), [studentId]: status }
      }));
    }
  };

  const markAllPresent = () => {
    const roster = getActiveRoster();
    const allPresent: Record<string, StatusType> = {};
    roster.forEach(s => { allPresent[s.id] = 'present'; });
    if (teacherMode === 'class_teacher') {
      if (ctScope === 'my_class') setMyClassAttendance(allPresent);
      else setOtherClassAttendance(prev => ({ ...prev, [selectedOtherClassId]: allPresent }));
    } else {
      setSubjectAttendance(prev => ({ ...prev, [selectedPeriodId]: allPresent }));
    }
  };

  const roster = getActiveRoster();
  const totalCount = roster.length;
  const presentCount = roster.filter(s => getStudentStatus(s.id) === 'present').length;
  const absentCount = totalCount - presentCount;
  const attendancePercent = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;

  const handleSaveRegister = () => {
    const contextLabel =
      teacherMode === 'class_teacher'
        ? ctScope === 'my_class'
          ? `My Class (8th Std - A) • Period ${selectedCtPeriod}`
          : `Substitute Coverage: ${activeOtherClass.label} (${coverageDuration})`
        : `${activePeriod.subject} • ${activePeriod.className} (${activePeriod.period})`;

    // Sync Aarav Sharma (std_101) live into Student & Parent Period-Wise Attendance Calendar!
    const aaravStatus = getStudentStatus('std_101');
    const periodNum = teacherMode === 'class_teacher'
      ? selectedCtPeriod
      : activePeriod.id === 'p1' ? 1 : activePeriod.id === 'p3' ? 3 : 5;
    const subjectName = teacherMode === 'class_teacher' ? 'Mathematics' : activePeriod.subject;
    recordPeriodAttendance(selectedDate, periodNum, subjectName, user.name, aaravStatus);

    setSavedBanner(`Saved ${contextLabel}: ${presentCount} Present, ${absentCount} Absent (${attendancePercent}%). Synced to Student & Parent Calendar!`);
    addNotification({
      title: teacherMode === 'class_teacher' && ctScope === 'other_class'
        ? 'Substitute Class Attendance Logged'
        : 'Period-Wise Attendance Saved',
      message: `${contextLabel} — ${presentCount}/${totalCount} Present on ${selectedDate}.`,
      type: 'academic',
      targetTab: 'attendance_mgr',
      sourceLabel: 'Attendance Marker',
      roles: ['teacher', 'admin']
    });
    setTimeout(() => setSavedBanner(null), 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Top Banner + Teacher Mode Switcher */}
      <div className="p-6 rounded-3xl purple-gradient-hero text-white shadow-xl glow-purple flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 border border-white/25">
            <CheckSquare className="w-3.5 h-3.5 text-amber-300" /> Dedicated Attendance Console • {user.name}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Attendance Marker</h1>
          <p className="text-xs text-purple-100 font-medium max-w-xl">
            Switch between <strong>Class Teacher (CT) Mode</strong> (own class or substitute coverage when another CT is on leave) and <strong>Subject Teacher Mode</strong> (period-wise attendance).
          </p>
        </div>

        {/* Two Mode Switcher */}
        <div className="flex bg-white/95 p-1.5 rounded-2xl shadow-md border border-white/40 text-xs shrink-0">
          <button
            type="button"
            onClick={() => setTeacherMode('class_teacher')}
            className={`px-4 py-2.5 rounded-xl font-black transition-all flex items-center gap-2 cursor-pointer ${
              teacherMode === 'class_teacher'
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white shadow-sm'
                : 'text-purple-900 hover:bg-purple-50'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Class Teacher Mode</span>
          </button>
          <button
            type="button"
            onClick={() => setTeacherMode('subject_teacher')}
            className={`px-4 py-2.5 rounded-xl font-black transition-all flex items-center gap-2 cursor-pointer ${
              teacherMode === 'subject_teacher'
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white shadow-sm'
                : 'text-purple-900 hover:bg-purple-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Subject Teacher Mode</span>
          </button>
        </div>
      </div>

      {/* Mode Specific Sub-Controls */}
      <div className="p-5 rounded-3xl clay-card space-y-4">
        {teacherMode === 'class_teacher' ? (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 bg-purple-50 p-1.5 rounded-2xl border border-purple-100 text-xs">
                <button
                  type="button"
                  onClick={() => setCtScope('my_class')}
                  className={`px-4 py-2 rounded-xl font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                    ctScope === 'my_class' ? 'bg-emerald-600 text-white shadow-xs' : 'text-purple-900 hover:bg-white'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>My Class (8th Std - A)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCtScope('other_class')}
                  className={`px-4 py-2 rounded-xl font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                    ctScope === 'other_class' ? 'bg-amber-600 text-white shadow-xs' : 'text-purple-900 hover:bg-white'
                  }`}
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>Other Class (CT Leave Coverage)</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Calendar className="w-4 h-4 text-[#7C3AED]" />
                <label className="font-bold text-purple-900">Date:</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-purple-200 bg-purple-50/50 text-[#1E1B4B] font-bold focus:outline-none focus:border-[#7C3AED]"
                />
                {ctScope === 'my_class' && (
                  <select
                    value={selectedCtPeriod}
                    onChange={(e) => setSelectedCtPeriod(Number(e.target.value))}
                    className="px-3 py-1.5 rounded-xl border border-purple-200 bg-purple-50/50 text-[#1E1B4B] font-bold focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>Period {num}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {ctScope === 'other_class' && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-amber-900 font-black">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span>Substitute / Relief Attendance — Take attendance when another Class Teacher is absent</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-amber-900 mb-1">Select Other Class</label>
                    <select
                      value={selectedOtherClassId}
                      onChange={(e) => setSelectedOtherClassId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-amber-300 text-[#1E1B4B] font-bold focus:outline-none"
                    >
                      {OTHER_CLASSES.map(c => (
                        <option key={c.id} value={c.id}>
                          {c.label} ({c.absentCT})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-amber-900 mb-1">Coverage Duration (CT Leave)</label>
                    <select
                      value={coverageDuration}
                      onChange={(e) => setCoverageDuration(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-amber-300 text-[#1E1B4B] font-bold focus:outline-none"
                    >
                      <option value="1 Day (Today)">1 Day (Today)</option>
                      <option value="2 Days (CT Leave)">2 Days (CT Leave)</option>
                      <option value="3 Days (Extended Leave)">3 Days (Extended Leave)</option>
                      <option value="1 Week (Substitute Period)">1 Week (Substitute Period)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-amber-900 mb-1">Handover / Leave Note</label>
                    <input
                      type="text"
                      value={coverageNote}
                      onChange={(e) => setCoverageNote(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-amber-300 text-[#1E1B4B] font-medium focus:outline-none"
                    />
                  </div>
                </div>
                <p className="text-[11px] font-bold text-amber-800">
                  Original Class Teacher: <strong>{activeOtherClass.absentCT}</strong> • Status: <span className="underline">{activeOtherClass.leaveStatus}</span>
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            <div className="space-y-1">
              <h3 className="font-black text-sm text-[#1E1B4B] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#7C3AED]" /> Subject Period-Wise Attendance
              </h3>
              <p className="text-[11px] text-purple-700 font-medium">
                Select your assigned period and class to mark attendance for your subject session.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SUBJECT_PERIODS.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPeriodId(p.id)}
                  className={`px-3.5 py-2 rounded-xl border font-bold text-left transition-all cursor-pointer ${
                    selectedPeriodId === p.id
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-xs'
                      : 'bg-purple-50/70 text-purple-900 border-purple-200 hover:bg-purple-100'
                  }`}
                >
                  <span className="block text-[11px] font-black">{p.className} • {p.subject}</span>
                  <span className={`block text-[10px] ${selectedPeriodId === p.id ? 'text-purple-100' : 'text-purple-700'}`}>{p.period}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Live Class Totals Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl clay-card">
          <span className="text-[11px] font-extrabold text-purple-700 uppercase tracking-wider">Total Students</span>
          <p className="text-3xl font-black text-[#1E1B4B] mt-1">{totalCount}</p>
          <p className="text-[11px] text-slate-500 font-medium mt-0.5">
            {teacherMode === 'class_teacher'
              ? ctScope === 'my_class' ? '8th Standard - Section A' : activeOtherClass.label
              : activePeriod.className}
          </p>
        </div>

        <div className="p-5 rounded-3xl clay-card border border-emerald-200 bg-emerald-50/40">
          <span className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5" /> Present
          </span>
          <p className="text-3xl font-black text-emerald-700 mt-1">{presentCount}</p>
          <p className="text-[11px] text-emerald-700 font-bold mt-0.5">Marked Present</p>
        </div>

        <div className="p-5 rounded-3xl clay-card border border-rose-200 bg-rose-50/40">
          <span className="text-[11px] font-extrabold text-rose-700 uppercase tracking-wider flex items-center gap-1">
            <UserX className="w-3.5 h-3.5" /> Absent
          </span>
          <p className="text-3xl font-black text-rose-600 mt-1">{absentCount}</p>
          <p className="text-[11px] text-rose-700 font-bold mt-0.5">Parent alerts on save</p>
        </div>

        <div className="p-5 rounded-3xl clay-card">
          <span className="text-[11px] font-extrabold text-purple-700 uppercase tracking-wider">Attendance Rate</span>
          <p className="text-3xl font-black text-[#7C3AED] mt-1">{attendancePercent}%</p>
          <div className="w-full h-2 bg-purple-100 rounded-full mt-2 overflow-hidden flex">
            <div className="h-full bg-emerald-500 transition-all" style={{ width: `${attendancePercent}%` }} />
            <div className="h-full bg-rose-500 transition-all" style={{ width: `${100 - attendancePercent}%` }} />
          </div>
        </div>
      </div>

      {/* Attendance Roster Table */}
      <div className="p-6 rounded-3xl clay-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-purple-100">
          <div>
            <h3 className="font-black text-lg text-[#1E1B4B]">
              {teacherMode === 'class_teacher'
                ? ctScope === 'my_class'
                  ? 'My Class Register — 8th Standard (A)'
                  : `Substitute Register — ${activeOtherClass.label}`
                : `${activePeriod.subject} Attendance — ${activePeriod.className}`}
            </h3>
            <p className="text-xs text-purple-700 font-medium">
              {selectedDate} • Total {totalCount} students • {presentCount} Present • {absentCount} Absent
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={markAllPresent}
              className="px-3.5 py-2 rounded-xl bg-purple-100 hover:bg-purple-200 text-purple-900 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Mark All Present
            </button>
            <button
              type="button"
              onClick={handleSaveRegister}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" /> Save Attendance
            </button>
          </div>
        </div>

        {savedBanner && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-2xl text-xs font-extrabold text-center">
            ✓ {savedBanner}
          </div>
        )}

        <div className="divide-y divide-purple-100 bg-purple-50/30 rounded-2xl border border-purple-100 overflow-hidden">
          {roster.map((std) => {
            const st = getStudentStatus(std.id);
            return (
              <div
                key={std.id}
                className="p-3.5 sm:px-5 flex items-center justify-between gap-3 hover:bg-white transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={std.avatar}
                    alt={std.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-200"
                  />
                  <div>
                    <h4 className="font-black text-xs sm:text-sm text-[#1E1B4B]">{std.name}</h4>
                    <p className="text-[11px] font-bold text-purple-700">Roll: {std.roll}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStudentStatus(std.id, 'present')}
                    className={`px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      st === 'present'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                    }`}
                  >
                    Present
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudentStatus(std.id, 'absent')}
                    className={`px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      st === 'absent'
                        ? 'bg-rose-500 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-rose-50 hover:text-rose-700'
                    }`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
