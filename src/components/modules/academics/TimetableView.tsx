import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../../context/AppContext';
import { WEEKLY_TIMETABLE } from '../../../mockData/mockData';
import {
  CalendarDays,
  Clock,
  BookOpen,
  User,
  MapPin,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const TimetableView: React.FC = () => {
  const { role, user, selectedChild } = useApp();
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [teacherMode, setTeacherMode] = useState<'subject_teacher' | 'class_teacher'>('subject_teacher');

  const isTeacher = role === 'teacher';
  const teacherFirstName = user.name.split(' ')[user.name.split(' ').length - 1] || 'Sharma';

  // Filter slots for Teacher Subject Mode vs full class schedule
  const getDaySlots = (day: string) => {
    const allSlots = WEEKLY_TIMETABLE[day] || [];
    if (isTeacher && teacherMode === 'subject_teacher') {
      return allSlots.filter(s => s.teacher.toLowerCase().includes(teacherFirstName.toLowerCase()));
    }
    return allSlots;
  };

  // Compute weekly totals
  const weeklyStats = useMemo(() => {
    let totalPeriods = 0;
    let totalHours = 0;
    const subjectMap: Record<string, { periods: number; hours: number; description: string; teacher: string }> = {};
    DAYS.forEach(day => {
      const slots = getDaySlots(day);
      totalPeriods += slots.length;
      slots.forEach(s => {
        totalHours += s.durationHours;
        if (!subjectMap[s.subject]) {
          subjectMap[s.subject] = { periods: 0, hours: 0, description: s.description, teacher: s.teacher };
        }
        subjectMap[s.subject].periods += 1;
        subjectMap[s.subject].hours += s.durationHours;
      });
    });
    return {
      totalPeriods,
      totalHours: Number(totalHours.toFixed(2)),
      subjects: Object.entries(subjectMap)
    };
  }, [isTeacher, teacherMode, teacherFirstName]);

  const activeSlots = getDaySlots(selectedDay);
  const dayHours = Number(activeSlots.reduce((sum, s) => sum + s.durationHours, 0).toFixed(2));

  const titleLabel =
    role === 'parent'
      ? `Weekly Timetable — ${selectedChild.name} (${selectedChild.grade})`
      : isTeacher
      ? teacherMode === 'subject_teacher'
        ? `My Teaching Schedule (${user.name})`
        : `Class Teacher Timetable — 8th Standard - Section A`
      : `Weekly Class Timetable — ${user.standard || '8th Standard - Section A'}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header Banner */}
      <div className="p-6 rounded-3xl purple-gradient-hero text-white shadow-xl glow-purple flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 border border-white/25">
            <CalendarDays className="w-3.5 h-3.5 text-amber-300" /> Weekly Academic Schedule
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">{titleLabel}</h1>
          <p className="text-xs text-purple-100 font-medium max-w-2xl">
            {isTeacher
              ? 'Switch between your personal Subject Teacher periods and your full Class Teacher schedule.'
              : 'View total weekly periods, teaching hours, and descriptions of every subject you will study.'}
          </p>
        </div>

        {/* Teacher Mode Switcher */}
        {isTeacher && (
          <div className="flex bg-white/95 p-1.5 rounded-2xl shadow-md text-xs shrink-0">
            <button
              type="button"
              onClick={() => setTeacherMode('subject_teacher')}
              className={`px-3.5 py-2 rounded-xl font-black flex items-center gap-1.5 cursor-pointer ${
                teacherMode === 'subject_teacher'
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white'
                  : 'text-purple-900 hover:bg-purple-50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>My Subject Periods</span>
            </button>
            <button
              type="button"
              onClick={() => setTeacherMode('class_teacher')}
              className={`px-3.5 py-2 rounded-xl font-black flex items-center gap-1.5 cursor-pointer ${
                teacherMode === 'class_teacher'
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white'
                  : 'text-purple-900 hover:bg-purple-50'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Class Teacher (Full)</span>
            </button>
          </div>
        )}
      </div>

      {/* Weekly Totals Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl clay-card">
          <span className="text-[11px] font-extrabold text-purple-700 uppercase tracking-wider">Periods / Week</span>
          <p className="text-3xl font-black text-[#1E1B4B] mt-1">{weeklyStats.totalPeriods}</p>
          <p className="text-[11px] text-slate-500 font-medium">Across Monday – Friday</p>
        </div>

        <div className="p-5 rounded-3xl clay-card">
          <span className="text-[11px] font-extrabold text-purple-700 uppercase tracking-wider">Total Hours / Week</span>
          <p className="text-3xl font-black text-[#7C3AED] mt-1">{weeklyStats.totalHours} hrs</p>
          <p className="text-[11px] text-slate-500 font-medium">45 mins per period</p>
        </div>

        <div className="p-5 rounded-3xl clay-card">
          <span className="text-[11px] font-extrabold text-purple-700 uppercase tracking-wider">{selectedDay} Periods</span>
          <p className="text-3xl font-black text-emerald-600 mt-1">{activeSlots.length}</p>
          <p className="text-[11px] text-emerald-700 font-bold">{dayHours} hrs scheduled</p>
        </div>

        <div className="p-5 rounded-3xl clay-card">
          <span className="text-[11px] font-extrabold text-purple-700 uppercase tracking-wider">Active Subjects</span>
          <p className="text-3xl font-black text-indigo-600 mt-1">{weeklyStats.subjects.length}</p>
          <p className="text-[11px] text-slate-500 font-medium">
            {isTeacher && teacherMode === 'subject_teacher' ? 'Handled by you' : 'Core curriculum'}
          </p>
        </div>
      </div>

      {/* Day Selector Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-purple-100 shadow-xs text-xs">
        {DAYS.map(day => {
          const count = getDaySlots(day).length;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`flex-1 min-w-[100px] py-2.5 px-3 rounded-xl font-black transition-all cursor-pointer ${
                selectedDay === day
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white shadow-sm'
                  : 'text-purple-900 hover:bg-purple-50'
              }`}
            >
              <span>{day}</span>
              <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${
                selectedDay === day ? 'bg-white/25 text-white' : 'bg-purple-100 text-[#7C3AED]'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Daily Periods List with Subject Descriptions */}
      <div className="p-6 rounded-3xl clay-card space-y-4">
        <div className="flex items-center justify-between border-b border-purple-100 pb-3">
          <h3 className="font-black text-lg text-[#1E1B4B] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#7C3AED]" />
            <span>{selectedDay} Schedule ({activeSlots.length} Periods • {dayHours} hrs)</span>
          </h3>
        </div>

        {activeSlots.length === 0 ? (
          <div className="p-6 text-center rounded-2xl bg-purple-50 border border-purple-100 text-xs font-bold text-purple-800">
            No classes scheduled for you on {selectedDay}.
          </div>
        ) : (
          <div className="space-y-3">
            {activeSlots.map((slot) => {
              const isMyPeriod = isTeacher && slot.teacher.toLowerCase().includes(teacherFirstName.toLowerCase());
              return (
                <div
                  key={`${selectedDay}_${slot.period}`}
                  className={`p-4 rounded-2xl border transition-all space-y-2 ${
                    isMyPeriod
                      ? 'bg-purple-50 border-purple-300 ring-1 ring-purple-200'
                      : 'bg-white border-purple-100 hover:border-purple-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#9333EA] text-white font-black text-xs flex items-center justify-center shrink-0">
                        P{slot.period}
                      </div>
                      <div>
                        <h4 className="font-black text-sm text-[#1E1B4B] flex items-center gap-2 flex-wrap">
                          <span>{slot.subject}</span>
                          {isMyPeriod && (
                            <span className="px-2 py-0.5 rounded-full bg-[#7C3AED] text-white text-[9px] font-black">
                              YOUR PERIOD
                            </span>
                          )}
                        </h4>
                        <p className="text-[11px] font-bold text-purple-700 flex items-center gap-3 flex-wrap">
                          <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {slot.time} ({slot.durationHours} hr)</span>
                          <span className="inline-flex items-center gap-1"><User className="w-3 h-3" /> {slot.teacher}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-black">
                        {slot.className}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-200 text-[10px] font-black inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {slot.room}
                      </span>
                    </div>
                  </div>

                  {/* Description of the subject to study */}
                  <div className="pl-0 sm:pl-13 text-xs text-slate-600 font-medium bg-purple-50/40 rounded-xl p-2.5 border border-purple-100/70">
                    <strong className="text-purple-950 font-black">Subject Description: </strong>
                    {slot.description}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Subject-Wise Weekly Hours & Descriptions Summary */}
      <div className="p-6 rounded-3xl clay-card space-y-4">
        <h3 className="font-black text-base text-[#1E1B4B] flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#7C3AED]" />
          <span>Weekly Subject Summary & Study Descriptions</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {weeklyStats.subjects.map(([subject, info]) => (
            <div key={subject} className="p-4 rounded-2xl bg-purple-50/40 border border-purple-100 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-sm text-[#1E1B4B]">{subject}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-[#7C3AED] text-[10px] font-black">
                  {info.periods} periods • {Number(info.hours.toFixed(2))} hrs/wk
                </span>
              </div>
              <p className="text-[11px] font-bold text-purple-800">Faculty: {info.teacher}</p>
              <p className="text-[11px] text-slate-600 font-medium">{info.description}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
