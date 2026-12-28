import React, { useState, useMemo } from 'react';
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
  ChevronLeft,
  ChevronRight,
  BookOpen,
  UserCheck,
  TrendingUp
} from 'lucide-react';

interface AttendanceReportProps {
  compact?: boolean;
  studentName?: string;
  studentGrade?: string;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const AttendanceReport: React.FC<AttendanceReportProps> = ({
  compact = false,
  studentName,
  studentGrade
}) => {
  const { user, selectedChild, role, attendanceRecords } = useApp();
  const { t } = useLanguage();

  const displayName = studentName || (role === 'parent' ? selectedChild.name : user.name);
  const displayGrade = studentGrade || (role === 'parent' ? selectedChild.grade : (user.standard || '8th Standard - Section A'));

  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [selectedDateKey, setSelectedDateKey] = useState<string>(() => {
    const keys = Object.keys(attendanceRecords).sort();
    return keys[keys.length - 1] || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  });
  const [openSection, setOpenSection] = useState<'period' | 'subject' | 'absent' | null>('period');

  const toggleSection = (key: 'period' | 'subject' | 'absent') => {
    setOpenSection(prev => (prev === key ? null : key));
  };

  const changeMonth = (delta: number) => {
    let m = viewMonth + delta;
    let y = viewYear;
    if (m < 0) {
      m = 11;
      y -= 1;
    } else if (m > 11) {
      m = 0;
      y += 1;
    }
    setViewMonth(m);
    setViewYear(y);
  };

  // Build calendar cells for viewYear/viewMonth
  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: { day: number | null; dateKey: string | null; isWeekend: boolean }[] = [];
    for (let i = 0; i < firstDay; i++) {
      cells.push({ day: null, dateKey: null, isWeekend: false });
    }
    for (let d = 1; d <= totalDays; d++) {
      const dow = new Date(viewYear, viewMonth, d).getDay();
      const dateKey = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, dateKey, isWeekend: dow === 0 || dow === 6 });
    }
    return cells;
  }, [viewYear, viewMonth]);

  // Stats across recorded days in viewed month (or all records fallback)
  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
  const monthRecords = Object.values(attendanceRecords).filter(r => r.date.startsWith(monthPrefix));
  const statsSource = monthRecords.length > 0 ? monthRecords : Object.values(attendanceRecords);

  const totalDays = statsSource.length;
  const totalPresent = statsSource.filter(r => r.status === 'present').length;
  const totalPartial = statsSource.filter(r => r.status === 'late').length;
  const totalAbsent = statsSource.filter(r => r.status === 'absent').length;
  const overallPct = totalDays > 0 ? Math.round(((totalPresent + totalPartial * 0.5) / totalDays) * 100) : 0;

  // Subject-wise aggregation from period-wise records
  const subjectStats = useMemo(() => {
    const map: Record<string, { held: number; attended: number }> = {};
    statsSource.forEach(rec => {
      rec.periods.forEach(p => {
        if (!map[p.subject]) map[p.subject] = { held: 0, attended: 0 };
        map[p.subject].held += 1;
        if (p.status === 'present') map[p.subject].attended += 1;
      });
    });
    return Object.entries(map).map(([subject, s]) => ({
      subject,
      held: s.held,
      attended: s.attended,
      pct: s.held > 0 ? Math.round((s.attended / s.held) * 100) : 100
    }));
  }, [statsSource]);

  const absentLogs = useMemo(
    () =>
      Object.values(attendanceRecords)
        .filter(r => r.status === 'absent' || r.status === 'late')
        .sort((a, b) => b.date.localeCompare(a.date)),
    [attendanceRecords]
  );

  const selectedRecord = attendanceRecords[selectedDateKey];

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      {!compact && (
        <div className="p-6 rounded-3xl purple-gradient-hero text-white shadow-xl glow-purple flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 border border-white/25">
              <UserCheck className="w-3.5 h-3.5 text-amber-300" /> {t('att.badge', 'Attendance Record')}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black">
              {t('att.title', 'Attendance Calendar & Report')} — {displayName}
            </h1>
            <p className="text-xs text-purple-100 font-medium">
              {displayGrade} • Click any date on the calendar to inspect period-wise attendance status.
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

      {compact && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-purple-100">
          <div>
            <h3 className="text-base font-black text-[#1E1B4B] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span>{t('att.title', 'Attendance Calendar & Period-Wise Report')} ({displayName})</span>
            </h3>
            <p className="text-[11px] text-purple-700 font-medium">
              {displayGrade} • Click any highlighted date to inspect period-wise attendance and leave details.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black self-start sm:self-auto">
            {overallPct}% {t('dash.present', 'Present')} ({totalPresent}/{totalDays} days)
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
          <p className="text-[10px] text-emerald-700 font-bold">{MONTH_NAMES[viewMonth]} {viewYear}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs">
          <span className="text-[10px] font-extrabold text-purple-700 uppercase tracking-wider flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {t('att.totalDays', 'Working Days')}
          </span>
          <p className="text-2xl font-black text-[#1E1B4B] mt-1">{totalDays}</p>
          <p className="text-[10px] text-slate-500 font-medium">Recorded school days</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs">
          <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> {t('att.presentDays', 'Present Days')}
          </span>
          <p className="text-2xl font-black text-emerald-600 mt-1">{totalPresent}</p>
          <p className="text-[10px] text-emerald-700 font-bold">{totalPartial} partial / late day(s)</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs">
          <span className="text-[10px] font-extrabold text-rose-700 uppercase tracking-wider flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" /> {t('att.absentDays', 'Absent Days')}
          </span>
          <p className="text-2xl font-black text-rose-600 mt-1">{totalAbsent}</p>
          <p className="text-[10px] text-rose-700 font-bold">Full day absences</p>
        </div>
      </div>

      {/* INTERACTIVE MONTHLY CALENDAR VIEW */}
      <div className="p-5 rounded-3xl bg-white border border-purple-100 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-black text-base text-[#1E1B4B] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#7C3AED]" />
              <span>Monthly Attendance Calendar</span>
            </h3>
            <p className="text-[11px] text-purple-700 font-medium">
              Green = Present • Red = Absent • Amber = Partial (Missed a period) • Gray = Weekend / No Record
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#7C3AED] cursor-pointer"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-black text-[#1E1B4B] min-w-[120px] text-center">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#7C3AED] cursor-pointer"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-black text-slate-500 uppercase">
          {WEEKDAYS.map(w => (
            <div key={w} className="py-1">{w}</div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {calendarCells.map((cell, idx) => {
            if (cell.day === null || !cell.dateKey) {
              return <div key={`empty_${idx}`} className="h-12 sm:h-14 rounded-xl bg-transparent" />;
            }
            const rec = attendanceRecords[cell.dateKey];
            const isSelected = selectedDateKey === cell.dateKey;

            let style = 'bg-slate-50 text-slate-400 border-slate-200';
            let statusLabel = cell.isWeekend ? 'Wknd' : '';
            if (rec?.status === 'present') {
              style = 'bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200';
              statusLabel = 'P';
            } else if (rec?.status === 'absent') {
              style = 'bg-rose-100 text-rose-900 border-rose-300 hover:bg-rose-200';
              statusLabel = 'A';
            } else if (rec?.status === 'late') {
              style = 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200';
              statusLabel = 'P*';
            }

            return (
              <button
                key={cell.dateKey}
                type="button"
                onClick={() => {
                  setSelectedDateKey(cell.dateKey!);
                  setOpenSection('period');
                }}
                className={`h-12 sm:h-14 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${style} ${
                  isSelected ? 'ring-2 ring-[#7C3AED] scale-105 font-black shadow-sm' : ''
                }`}
                title={`${cell.dateKey}${rec ? ` — ${rec.status.toUpperCase()}` : ''}`}
              >
                <span className="text-xs sm:text-sm font-black leading-none">{cell.day}</span>
                {statusLabel && (
                  <span className="text-[9px] font-extrabold mt-0.5 leading-none">{statusLabel}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-purple-100 text-[11px] font-bold">
          <span className="flex items-center gap-1.5 text-emerald-800"><span className="w-3 h-3 rounded bg-emerald-300 inline-block" /> Present (P)</span>
          <span className="flex items-center gap-1.5 text-rose-800"><span className="w-3 h-3 rounded bg-rose-300 inline-block" /> Absent (A)</span>
          <span className="flex items-center gap-1.5 text-amber-800"><span className="w-3 h-3 rounded bg-amber-300 inline-block" /> Partial / Missed Period (P*)</span>
          <span className="flex items-center gap-1.5 text-slate-500"><span className="w-3 h-3 rounded bg-slate-200 inline-block" /> Weekend / Upcoming</span>
        </div>
      </div>

      {/* Collapsible Dropdowns */}
      <div className="space-y-3">
        {/* Dropdown 1: Selected Date Period-Wise Breakdown */}
        <div className="rounded-2xl bg-white border border-purple-100 shadow-xs overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('period')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-purple-50/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#7C3AED] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-black text-sm text-[#1E1B4B]">
                  Period-Wise Attendance — {selectedDateKey}
                </h4>
                <p className="text-[11px] text-purple-700 font-medium">
                  {selectedRecord
                    ? `${selectedRecord.note || 'Click to view periods'}`
                    : 'No attendance record logged for this date yet.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {selectedRecord && (
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                  selectedRecord.status === 'present' ? 'bg-emerald-100 text-emerald-800' :
                  selectedRecord.status === 'absent' ? 'bg-rose-100 text-rose-800' :
                  'bg-amber-100 text-amber-800'
                }`}>
                  {selectedRecord.status}
                </span>
              )}
              {openSection === 'period' ? <ChevronUp className="w-4 h-4 text-[#7C3AED]" /> : <ChevronDown className="w-4 h-4 text-purple-400" />}
            </div>
          </button>

          <AnimatePresence>
            {openSection === 'period' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden border-t border-purple-100"
              >
                <div className="p-4 bg-purple-50/20">
                  {!selectedRecord ? (
                    <p className="text-xs text-slate-500 font-medium text-center py-3">
                      Select any green, red, or amber date from the calendar above to view period-wise details.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                      {selectedRecord.periods.map(p => (
                        <div
                          key={p.period}
                          className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                            p.status === 'present'
                              ? 'bg-emerald-50 border-emerald-200'
                              : 'bg-rose-50 border-rose-200'
                          }`}
                        >
                          <div>
                            <p className="font-black text-[#1E1B4B]">P{p.period}: {p.subject}</p>
                            <p className="text-[10px] text-slate-600 font-bold">{p.time} • {p.teacher}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                            p.status === 'present' ? 'bg-emerald-600 text-white' : 'bg-rose-500 text-white'
                          }`}>
                            {p.status === 'present' ? 'Present' : 'Absent'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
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
                  Calculated directly from period-wise records
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black hidden sm:inline">
                {subjectStats.length} Subjects
              </span>
              {openSection === 'subject' ? <ChevronUp className="w-4 h-4 text-[#7C3AED]" /> : <ChevronDown className="w-4 h-4 text-purple-400" />}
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
                  {subjectStats.map(sub => (
                    <div key={sub.subject} className="p-3 rounded-xl bg-white border border-purple-100 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-[#1E1B4B]">{sub.subject}</span>
                        <span className="font-black text-emerald-700">
                          {sub.attended} / {sub.held} periods ({sub.pct}%)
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

        {/* Dropdown 3: Absent & Leave Dates Log */}
        <div className="rounded-2xl bg-white border border-purple-100 shadow-xs overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('absent')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-purple-50/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <XCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-black text-sm text-[#1E1B4B]">{t('att.leaveTitle', 'Absent & Partial Dates History')}</h4>
                <p className="text-[11px] text-purple-700 font-medium">
                  Every absent or missed-period date with reason
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black hidden sm:inline">
                {absentLogs.length} Dates
              </span>
              {openSection === 'absent' ? <ChevronUp className="w-4 h-4 text-[#7C3AED]" /> : <ChevronDown className="w-4 h-4 text-purple-400" />}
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
                  {absentLogs.length === 0 ? (
                    <p className="text-xs text-emerald-700 font-bold text-center py-2">
                      100% attendance! No absent dates recorded.
                    </p>
                  ) : (
                    absentLogs.map(entry => (
                      <div
                        key={entry.date}
                        onClick={() => {
                          setSelectedDateKey(entry.date);
                          setOpenSection('period');
                        }}
                        className="p-3 rounded-xl bg-white border border-purple-100 hover:border-purple-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <p className="font-black text-[#1E1B4B]">{entry.date}</p>
                          <p className="text-[11px] text-slate-600 font-medium">{entry.note}</p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase self-start sm:self-auto ${
                          entry.status === 'absent' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {entry.status === 'absent' ? 'Absent' : 'Partial Day'}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
