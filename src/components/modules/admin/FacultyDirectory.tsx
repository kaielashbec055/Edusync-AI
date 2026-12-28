import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../../context/AppContext';
import { SubjectHandlingStatus } from '../../../types';
import {
  Users,
  Phone,
  Mail,
  Award,
  Briefcase,
  BookOpen,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search
} from 'lucide-react';

export const FacultyDirectory: React.FC = () => {
  const { facultyList, updateFacultySubjectStatus } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | SubjectHandlingStatus>('all');

  const filteredFaculty = facultyList.filter((f) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      f.name.toLowerCase().includes(q) ||
      f.degree.toLowerCase().includes(q) ||
      f.subjectsHandled.some(
        s => s.subject.toLowerCase().includes(q) || s.classHandled.toLowerCase().includes(q)
      );
    const matchesStatus =
      statusFilter === 'all' || f.subjectsHandled.some(s => s.status === statusFilter);
    return matchesSearch && matchesStatus;
  });

  const allSubjects = facultyList.flatMap(f => f.subjectsHandled);
  const completedCount = allSubjects.filter(s => s.status === 'Completed').length;
  const pendingCount = allSubjects.filter(s => s.status === 'Pending').length;
  const notCompletedCount = allSubjects.filter(s => s.status === 'Not Completed').length;

  const statusBadgeStyle = (status: SubjectHandlingStatus) => {
    if (status === 'Completed') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (status === 'Pending') return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-rose-100 text-rose-800 border-rose-200';
  };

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
            <Users className="w-3.5 h-3.5 text-amber-300" /> Admin Faculty Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Faculty Directory & Subject Handling Status</h1>
          <p className="text-xs text-purple-100 font-medium max-w-2xl">
            View faculty profiles (age, phone number, degree, experience), assigned classes & subjects, and live syllabus completion status synced from the Teacher Portal.
          </p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl clay-card">
          <span className="text-[11px] font-extrabold text-purple-700 uppercase">Total Faculty</span>
          <p className="text-3xl font-black text-[#1E1B4B] mt-1">{facultyList.length}</p>
          <p className="text-[11px] text-slate-500 font-medium">Active teaching staff</p>
        </div>
        <div className="p-5 rounded-3xl clay-card border border-emerald-200 bg-emerald-50/40">
          <span className="text-[11px] font-extrabold text-emerald-700 uppercase flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
          </span>
          <p className="text-3xl font-black text-emerald-700 mt-1">{completedCount}</p>
          <p className="text-[11px] text-emerald-700 font-bold">Subjects completed</p>
        </div>
        <div className="p-5 rounded-3xl clay-card border border-amber-200 bg-amber-50/40">
          <span className="text-[11px] font-extrabold text-amber-700 uppercase flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Pending
          </span>
          <p className="text-3xl font-black text-amber-700 mt-1">{pendingCount}</p>
          <p className="text-[11px] text-amber-700 font-bold">In progress</p>
        </div>
        <div className="p-5 rounded-3xl clay-card border border-rose-200 bg-rose-50/40">
          <span className="text-[11px] font-extrabold text-rose-700 uppercase flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> Not Completed
          </span>
          <p className="text-3xl font-black text-rose-600 mt-1">{notCompletedCount}</p>
          <p className="text-[11px] text-rose-700 font-bold">Needs attention</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-purple-100 shadow-xs text-xs">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search faculty, subject, class, degree..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-medium focus:outline-none focus:border-[#7C3AED]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'Completed', 'Pending', 'Not Completed'] as const).map(st => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl font-black cursor-pointer transition-all ${
                statusFilter === st
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'bg-purple-50 text-purple-900 hover:bg-purple-100'
              }`}
            >
              {st === 'all' ? 'All Status' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Faculty Cards */}
      <div className="space-y-5">
        {filteredFaculty.map((fac) => (
          <div key={fac.id} className="p-6 rounded-3xl clay-card space-y-4">
            {/* Top: Faculty Identity Details */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-purple-100">
              <div className="flex items-center gap-4">
                <img
                  src={fac.avatar}
                  alt={fac.name}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-purple-200 shadow-sm shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-black text-[#1E1B4B]">{fac.name}</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-[#7C3AED] text-[10px] font-black">
                      {fac.employeeId}
                    </span>
                    {fac.isClassTeacherOf && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-black">
                        Class Teacher: {fac.isClassTeacherOf}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-purple-800 mt-0.5 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#7C3AED]" /> {fac.degree}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs shrink-0">
                <div className="px-3 py-2 rounded-xl bg-purple-50/60 border border-purple-100">
                  <span className="text-[10px] font-bold text-purple-700 block">Age</span>
                  <span className="font-black text-[#1E1B4B]">{fac.age} Years</span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-purple-50/60 border border-purple-100">
                  <span className="text-[10px] font-bold text-purple-700 block flex items-center gap-1">
                    <Briefcase className="w-3 h-3" /> Experience
                  </span>
                  <span className="font-black text-[#1E1B4B]">{fac.yearsExperience} Years</span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-purple-50/60 border border-purple-100 col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-bold text-purple-700 block flex items-center gap-1">
                    <Phone className="w-3 h-3" /> Phone
                  </span>
                  <span className="font-black text-[#1E1B4B]">{fac.phone}</span>
                </div>
              </div>
            </div>

            <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5 -mt-2">
              <Mail className="w-3.5 h-3.5 text-purple-400" /> {fac.email}
            </p>

            {/* Below: Subject, Class & Subject Handling Status */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-black uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#7C3AED]" /> Subjects & Classes Handled (Syllabus Status)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {fac.subjectsHandled.map((sh, idx) => (
                  <div key={`${fac.id}_${idx}`} className="p-4 rounded-2xl bg-purple-50/40 border border-purple-100 space-y-2.5 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-black text-sm text-[#1E1B4B]">{sh.subject}</p>
                        <p className="text-[11px] font-bold text-purple-700">{sh.classHandled}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black border whitespace-nowrap ${statusBadgeStyle(sh.status)}`}>
                        {sh.status}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-slate-600">
                        <span>Completion</span>
                        <span>{sh.completionPercent}%</span>
                      </div>
                      <div className="w-full h-2 bg-purple-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            sh.status === 'Completed' ? 'bg-emerald-500' :
                            sh.status === 'Pending' ? 'bg-amber-500' : 'bg-rose-500'
                          }`}
                          style={{ width: `${sh.completionPercent}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex gap-1 pt-1">
                      {(['Completed', 'Pending', 'Not Completed'] as SubjectHandlingStatus[]).map(st => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => updateFacultySubjectStatus(fac.id, idx, st)}
                          className={`flex-1 py-1 rounded-lg text-[9px] font-black cursor-pointer transition-colors ${
                            sh.status === st
                              ? st === 'Completed' ? 'bg-emerald-600 text-white' : st === 'Pending' ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'
                              : 'bg-white text-slate-600 border border-slate-200 hover:bg-purple-50'
                          }`}
                        >
                          {st === 'Not Completed' ? 'Not Done' : st}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
