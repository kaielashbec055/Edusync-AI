import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../../context/AppContext';
import { useLanguage } from '../../../context/LanguageContext';
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  BookOpen,
  UserCheck,
  TrendingUp
} from 'lucide-react';

interface AttendanceReportProps {
  compact?: boolean;
  studentName?: string;
  studentGrade?: string;
}

const MONTHLY_DATA = [
  { month: 'May 2026 (Current)', total: 22, present: 21, absent: 1, late: 0, pct: 95 },
  { month: 'April 2026', total: 20, present: 19, absent: 1, late: 1, pct: 95 },
  { month: 'March 2026', total: 22, present: 22, absent: 0, late: 0, pct: 100 },
  { month: 'February 2026', total: 20, present: 18, absent: 2, late: 0, pct: 90 },
  { month: 'January 2026', total: 18, present: 17, absent: 1, late: 1, pct: 94 },
  { month: 'December 2025', total: 18, present: 17, absent: 1, late: 0, pct: 94 }
];

const SUBJECT_ATTENDANCE = [
  { subject: 'Mathematics', held: 38, attended: 37, absent: 1, pct: 97 },
  { subject: 'Science (Physics & Chem)', held: 36, attended: 34, absent: 2, pct: 94 },
  { subject: 'English Literature', held: 32, attended: 31, absent: 1, pct: 97 },
  { subject: 'Social Studies', held: 28, attended: 26, absent: 2, pct: 93 },
  { subject: 'Computer Science', held: 20, attended: 20, absent: 0, pct: 100 }
];

const ABSENT_LOG = [
  { date: '2026-05-14', day: 'Thursday', reason: 'Mild fever (Medical note submitted)', status: 'Approved Leave' },
  { date: '2026-04-08', day: 'Wednesday', reason: 'Family dental appointment', status: 'Approved Leave' },
  { date: '2026-02-19', day: 'Thursday', reason: 'Seasonal cold', status: 'Approved Leave' },
  { date: '2026-02-18', day: 'Wednesday', reason: 'Seasonal cold', status: 'Approved Leave' },
  { date: '2026-01-22', day: 'Thursday', reason: 'Out of station', status: 'Approved Leave' },
  { date: '2025-12-11', day: 'Thursday', reason: 'Personal leave', status: 'Approved Leave' }
];

export const AttendanceReport: React.FC<AttendanceReportProps> = ({
  compact = false,
  studentName,
  studentGrade
}) => {
  const { user, selectedChild, role } = useApp();
  const { t } = useLanguage();

  const displayName = studentName || (role === 'parent' ? selectedChild.name : user.name);
  const displayGrade = studentGrade || (role === 'parent' ? selectedChild.grade : (user.standard || '8th Standard'));

  const [selectedMonth, setSelectedMonth] = useState<string>(MONTHLY_DATA[0].month);
  const [openSection, setOpenSection] = useState<'monthly' | 'subject' | 'absent' | null>(compact ? null : 'monthly');

  const toggleSection = (key: 'monthly' | 'subject' | 'absent') => {
    setOpenSection(prev => (prev === key ? null : key));
  };

  const activeMonth = MONTHLY_DATA.find(m => m.month === selectedMonth) || MONTHLY_DATA[0];
  const totalDays = MONTHLY_DATA.reduce((a, b) => a + b.total, 0);
  const totalPresent = MONTHLY_DATA.reduce((a, b) => a + b.present, 0);
  const totalAbsent = MONTHLY_DATA.reduce((a, b) => a + b.absent, 0);
  const overallPct = Math.round((totalPresent / totalDays) * 100);

  return (
    <div className="space-y-5">
      {/* Header Banner (full mode only) */}
      {!compact && (
        <div className="p-6 rounded-3xl purple-gradient-hero text-white shadow-xl glow-purple flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 border border-white/25">
              <UserCheck className="w-3.5 h-3.5 text-amber-300" /> {t('att.badge', 'Attendance Record')}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black">
              {t('att.title', 'Attendance Report')} — {displayName}
            </h1>
            <p className="text-xs text-purple-100 font-medium">
              {displayGrade} • {t('att.subtitle', 'Use the dropdown panels below to inspect monthly, subject-wise, and leave details.')}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white/95 text-[#1E1B4B] shadow-md text-center shrink-0 min-w-[130px]">
            <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider block">
              {t('att.overall', 'Overall Rate')}
            </span>
            <span className="text-3xl font-black text-emerald-600">{overallPct}%</span>
          </div>
        </div>
      )}

      {/* Compact Section Title */}
      {compact && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-purple-100">
          <div>
            <h3 className="text-base font-black text-[#1E1B4B] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span>{t('att.title', 'Attendance Report')} ({displayName})</span>
            </h3>
            <p className="text-[11px] text-purple-700 font-medium">
              {displayGrade} • {t('att.expandHint', 'Select a dropdown below to view detailed attendance records.')}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black self-start sm:self-auto">
            {overallPct}% {t('dash.present', 'Present')} ({totalPresent}/{totalDays})
          </span>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
          <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> {t('att.overall', 'Overall Rate')}
          </span>
          <p className="text-2xl font-black text-emerald-700 mt-1">{overallPct}%</p>
          <p className="text-[10px] text-emerald-700 font-bold">{t('att.standing', 'Excellent Standing')}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs">
          <span className="text-[10px] font-extrabold text-purple-700 uppercase tracking-wider flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {t('att.totalDays', 'Working Days')}
          </span>
          <p className="text-2xl font-black text-[#1E1B4B] mt-1">{totalDays}</p>
          <p className="text-[10px] text-slate-500 font-medium">{t('att.academicTerm', 'Current Academic Term')}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs">
          <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> {t('att.presentDays', 'Present Days')}
          </span>
          <p className="text-2xl font-black text-emerald-600 mt-1">{totalPresent}</p>
          <p className="text-[10px] text-emerald-700 font-bold">{t('att.verified', 'Verified via Gate QR')}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs">
          <span className="text-[10px] font-extrabold text-rose-700 uppercase tracking-wider flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" /> {t('att.absentDays', 'Absent Days')}
          </span>
          <p className="text-2xl font-black text-rose-600 mt-1">{totalAbsent}</p>
          <p className="text-[10px] text-rose-700 font-bold">{t('att.approved', 'All Approved Leaves')}</p>
        </div>
      </div>

      {/* Collapsible Dropdown Panels (Not dumped in a single row!) */}
      <div className="space-y-3">
        {/* Dropdown 1: Month-by-Month Attendance */}
        <div className="rounded-2xl bg-white border border-purple-100 shadow-xs overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('monthly')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-purple-50/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#7C3AED] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-black text-sm text-[#1E1B4B]">{t('att.monthlyTitle', 'Month-by-Month Attendance')}</h4>
                <p className="text-[11px] text-purple-700 font-medium">
                  {t('att.monthlyDesc', 'Pick a month from the dropdown to view detailed attendance stats')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-purple-100 text-[#7C3AED] text-[10px] font-black hidden sm:inline">
                {activeMonth.pct}% ({selectedMonth})
              </span>
              {openSection === 'monthly' ? (
                <ChevronUp className="w-4 h-4 text-[#7C3AED]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-purple-400" />
              )}
            </div>
          </button>

          <AnimatePresence>
            {openSection === 'monthly' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden border-t border-purple-100"
              >
                <div className="p-4 space-y-4 bg-purple-50/20">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <label className="text-xs font-black text-purple-900">
                      {t('att.selectMonth', 'Select Month')}:
                    </label>
                    <select
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(e.target.value)}
                      className="px-3.5 py-2 rounded-xl bg-white border border-purple-200 text-xs font-black text-[#1E1B4B] focus:outline-none focus:border-[#7C3AED]"
                    >
                      {MONTHLY_DATA.map((m) => (
                        <option key={m.month} value={m.month}>
                          {m.month} — {m.pct}% ({m.present}/{m.total} days)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-white border border-purple-100">
                      <span className="text-[10px] font-bold text-slate-500 block">{t('att.totalDays', 'Working Days')}</span>
                      <span className="text-lg font-black text-[#1E1B4B]">{activeMonth.total}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                      <span className="text-[10px] font-bold text-emerald-700 block">{t('dash.present', 'Present')}</span>
                      <span className="text-lg font-black text-emerald-700">{activeMonth.present}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                      <span className="text-[10px] font-bold text-rose-700 block">{t('att.absent', 'Absent')}</span>
                      <span className="text-lg font-black text-rose-600">{activeMonth.absent}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                      <span className="text-[10px] font-bold text-amber-700 block">{t('att.late', 'Late Arrivals')}</span>
                      <span className="text-lg font-black text-amber-700">{activeMonth.late}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dropdown 2: Subject-Wise Attendance */}
        <div className="rounded-2xl bg-white border border-purple-100 shadow-xs overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('subject')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-purple-50/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-black text-sm text-[#1E1B4B]">{t('att.subjectTitle', 'Subject-Wise Attendance')}</h4>
                <p className="text-[11px] text-purple-700 font-medium">
                  {t('att.subjectDesc', 'Expand to inspect classes held and attended per subject')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black hidden sm:inline">
                {SUBJECT_ATTENDANCE.length} Subjects
              </span>
              {openSection === 'subject' ? (
                <ChevronUp className="w-4 h-4 text-[#7C3AED]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-purple-400" />
              )}
            </div>
          </button>

          <AnimatePresence>
            {openSection === 'subject' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden border-t border-purple-100"
              >
                <div className="p-4 space-y-2.5 bg-purple-50/20">
                  {SUBJECT_ATTENDANCE.map((sub) => (
                    <div key={sub.subject} className="p-3 rounded-xl bg-white border border-purple-100 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-[#1E1B4B]">{sub.subject}</span>
                        <span className="font-black text-emerald-700">
                          {sub.attended} / {sub.held} ({sub.pct}%)
                        </span>
                      </div>
                      <div className="w-full bg-purple-100 h-2 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${sub.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dropdown 3: Absent / Leave Dates Log */}
        <div className="rounded-2xl bg-white border border-purple-100 shadow-xs overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('absent')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-purple-50/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-black text-sm text-[#1E1B4B]">{t('att.leaveTitle', 'Absent & Leave History Log')}</h4>
                <p className="text-[11px] text-purple-700 font-medium">
                  {t('att.leaveDesc', 'Expand to review absence dates, reasons, and approval status')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black hidden sm:inline">
                {ABSENT_LOG.length} Records
              </span>
              {openSection === 'absent' ? (
                <ChevronUp className="w-4 h-4 text-[#7C3AED]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-purple-400" />
              )}
            </div>
          </button>

          <AnimatePresence>
            {openSection === 'absent' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden border-t border-purple-100"
              >
                <div className="p-4 space-y-2 bg-purple-50/20">
                  {ABSENT_LOG.map((entry, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white border border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <p className="font-black text-[#1E1B4B]">{entry.date} • {entry.day}</p>
                        <p className="text-[11px] text-slate-600 font-medium">{entry.reason}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black self-start sm:self-auto">
                        {entry.status}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
