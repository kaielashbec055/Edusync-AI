import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Bus,
  ShieldCheck,
  Radio,
  Activity,
  TrendingUp,
  Send,
  CheckCircle2,
  BookOpen,
  ArrowRight
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user, facultyList, setActiveTab, addNotification } = useApp();
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementBody, setAnnouncementBody] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const totalSubjects = facultyList.reduce((acc, f) => acc + f.subjectsHandled.length, 0);
  const completedSubjects = facultyList.reduce(
    (acc, f) => acc + f.subjectsHandled.filter(s => s.status === 'Completed').length,
    0
  );
  const pendingSubjects = facultyList.reduce(
    (acc, f) => acc + f.subjectsHandled.filter(s => s.status === 'Pending').length,
    0
  );
  const notCompletedSubjects = totalSubjects - completedSubjects - pendingSubjects;

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementTitle.trim() || !announcementBody.trim()) return;
    addNotification({
      title: `Circular: ${announcementTitle.trim()}`,
      message: announcementBody.trim(),
      type: 'message',
      targetTab: 'communication',
      sourceLabel: 'Broadcast Circulars',
      roles: ['student', 'parent', 'teacher', 'admin']
    });
    setSentSuccess(true);
    setAnnouncementTitle('');
    setAnnouncementBody('');
    setTimeout(() => setSentSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header Command Banner (All Campus SOS / Emergency Panic removed) */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 border border-blue-200 shadow-md text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-md text-xs font-extrabold flex items-center gap-1.5 w-fit mb-2">
            <Radio className="w-3.5 h-3.5 text-white" /> Institution Command Center
          </span>
          <h1 className="text-2xl font-extrabold">Welcome, {user.name}</h1>
          <p className="text-blue-100 text-xs mt-1 font-medium">
            EduSync Operations • 1,240 Students • {facultyList.length} Featured Faculty • 42 Transport Buses Active
          </p>
        </div>

        <button
          onClick={() => setActiveTab('faculty')}
          className="px-5 py-3 rounded-2xl bg-white hover:bg-purple-50 text-[#7C3AED] font-extrabold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <Users className="w-4 h-4" /> View Faculty & Syllabus Status
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Total Enrolled</span>
            <div className="p-2.5 rounded-2xl bg-blue-50 text-[#4F7CFF]">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#1E293B] mt-2">1,240</p>
          <p className="text-[11px] text-emerald-600 font-extrabold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +4.2% YoY Growth
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Today Attendance</span>
            <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#1E293B] mt-2">98.2%</p>
          <p className="text-[11px] text-slate-500 font-medium mt-1">1,218 Present Today</p>
        </div>

        <div className="p-5 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Active Bus Fleet</span>
            <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-600">
              <Bus className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#1E293B] mt-2">42 / 42</p>
          <p className="text-[11px] text-emerald-600 font-extrabold mt-1">100% On-Time Status</p>
        </div>

        <div
          onClick={() => setActiveTab('faculty')}
          className="p-5 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-md cursor-pointer hover:border-purple-300 transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Syllabus Progress</span>
            <div className="p-2.5 rounded-2xl bg-purple-50 text-[#7C3AED]">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#7C3AED] mt-2">{completedSubjects} / {totalSubjects}</p>
          <p className="text-[11px] text-slate-500 font-medium mt-1">
            {pendingSubjects} Pending • {notCompletedSubjects} Not Completed
          </p>
        </div>
      </div>

      {/* Campus Circular Broadcast & Faculty Quick Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-md space-y-4">
          <div>
            <h3 className="font-extrabold text-base text-[#1E293B] flex items-center gap-2">
              <Send className="w-5 h-5 text-[#7C3AED]" />
              <span>Publish School Circular / Notice</span>
            </h3>
            <p className="text-xs text-slate-500 font-medium">Send academic circulars, exam schedules, or general updates to Students, Parents, and Teachers.</p>
          </div>

          <form onSubmit={handleBroadcast} className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
            <div>
              <label className="block font-extrabold text-[#1E293B] mb-1">Circular Title</label>
              <input
                type="text"
                value={announcementTitle}
                onChange={(e) => setAnnouncementTitle(e.target.value)}
                placeholder="e.g. Term II Parent-Teacher Meeting Schedule"
                required
                className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-[#1E293B] font-medium focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
            <div>
              <label className="block font-extrabold text-[#1E293B] mb-1">Message Details</label>
              <textarea
                value={announcementBody}
                onChange={(e) => setAnnouncementBody(e.target.value)}
                placeholder="Write the circular details for parents, students, and educators..."
                rows={3}
                required
                className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-[#1E293B] font-medium focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
            {sentSuccess && (
              <div className="p-2.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl font-extrabold text-center flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Circular dispatched to all portal notification centers!
              </div>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white font-extrabold rounded-2xl shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Publish Circular
            </button>
          </form>
        </div>

        {/* Faculty Quick Preview */}
        <div className="p-6 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-[#1E293B] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#7C3AED]" />
              <span>Faculty Snapshot</span>
            </h3>
            <button
              onClick={() => setActiveTab('faculty')}
              className="text-xs font-extrabold text-[#7C3AED] hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>
          <div className="space-y-2.5">
            {facultyList.slice(0, 4).map((f) => (
              <div key={f.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2.5">
                  <img src={f.avatar} alt={f.name} className="w-8 h-8 rounded-full object-cover ring-1 ring-purple-200" />
                  <div>
                    <p className="font-black text-[#1E293B] leading-tight">{f.name}</p>
                    <p className="text-[10px] text-slate-500 font-semibold">{f.yearsExperience} yrs • {f.age} yrs old</p>
                  </div>
                </div>
                <span className="text-[10px] font-black text-[#7C3AED] bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-full">
                  {f.subjectsHandled.length} sub
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
