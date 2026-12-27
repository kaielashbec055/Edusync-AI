import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  LayoutDashboard,
  Shield,
  HeartPulse,
  MessageSquare,
  BookOpen,
  Award,
  CreditCard,
  AlertOctagon,
  ChevronRight,
  Bus,
  CheckSquare,
  User,
  Settings,
  Bell,
  UserCheck
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { role, activeTab, setActiveTab, setIsSosModalOpen, notifications, homeworkList } = useApp();
  const { t } = useLanguage();

  const unreadRoleNotifs = notifications.filter(
    n => !n.read && (!n.roles || n.roles.includes(role))
  ).length;
  const notifBadge = unreadRoleNotifs > 0 ? `${unreadRoleNotifs} NEW` : undefined;
  const pendingHwCount = homeworkList.filter(h => h.status === 'pending').length;

  const getNavItems = () => {
    switch (role) {
      case 'student':
        return [
          { id: 'dashboard', label: t('menu.studentDashboard', 'Student Dashboard'), icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'homework_tests', label: t('menu.homeworkTests', 'Homework & Tests'), icon: <BookOpen className="w-4 h-4" />, badge: pendingHwCount > 0 ? `${pendingHwCount} PENDING` : undefined },
          { id: 'attendance', label: t('menu.myAttendance', 'Attendance'), icon: <UserCheck className="w-4 h-4" /> },
          { id: 'achievements', label: t('menu.quizzes', 'Gamified Quizzes & Badges'), icon: <Award className="w-4 h-4" />, badge: 'GAME' },
          { id: 'safety', label: t('menu.safety', 'Safety & Bus Tracker'), icon: <Bus className="w-4 h-4" />, badge: 'LIVE' },
          { id: 'wellness', label: t('menu.wellness', 'Mental Wellness'), icon: <HeartPulse className="w-4 h-4" />, badge: 'AI' },
          { id: 'notifications', label: t('nav.notifications', 'Notifications'), icon: <Bell className="w-4 h-4" />, badge: notifBadge },
          { id: 'communication', label: t('menu.communication', 'Messages & Circulars'), icon: <MessageSquare className="w-4 h-4" /> },
          { id: 'settings', label: t('nav.settings', 'Settings'), icon: <Settings className="w-4 h-4" /> },
          { id: 'profile', label: t('menu.profile', 'My Profile'), icon: <User className="w-4 h-4" /> }
        ];

      case 'parent':
        return [
          { id: 'dashboard', label: t('menu.parentDashboard', 'Parent Dashboard'), icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'academic_report', label: t('menu.academicReport', 'Academic Progress Report'), icon: <Award className="w-4 h-4" /> },
          { id: 'fees', label: t('menu.fees', 'Fee Portal & Receipts'), icon: <CreditCard className="w-4 h-4" /> },
          { id: 'safety', label: t('menu.parentSafety', 'Child Safety & Bus GPS'), icon: <Bus className="w-4 h-4" />, badge: 'LIVE' },
          { id: 'wellness', label: t('menu.childWellness', 'Child Wellness Pulse'), icon: <HeartPulse className="w-4 h-4" /> },
          { id: 'notifications', label: t('nav.notifications', 'Notifications'), icon: <Bell className="w-4 h-4" />, badge: notifBadge },
          { id: 'communication', label: t('menu.parentComm', 'Teacher Connect & Circulars'), icon: <MessageSquare className="w-4 h-4" /> },
          { id: 'settings', label: t('nav.settings', 'Settings'), icon: <Settings className="w-4 h-4" /> },
          { id: 'profile', label: t('menu.profile', 'My Profile'), icon: <User className="w-4 h-4" /> }
        ];

      case 'teacher':
        return [
          { id: 'dashboard', label: t('menu.teacherDashboard', 'Teacher Dashboard'), icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'attendance_mgr', label: t('menu.attendance', 'Attendance Marker'), icon: <CheckSquare className="w-4 h-4" /> },
          { id: 'homework_tests', label: t('menu.homeworkTests', 'Homework & Tests'), icon: <BookOpen className="w-4 h-4" />, badge: 'AI DRAFT' },
          { id: 'safety', label: t('menu.gatePass', 'Gate Pass & Transport'), icon: <Shield className="w-4 h-4" /> },
          { id: 'wellness', label: t('menu.teacherWellness', 'Teacher Wellness Hub'), icon: <HeartPulse className="w-4 h-4" /> },
          { id: 'notifications', label: t('nav.notifications', 'Notifications'), icon: <Bell className="w-4 h-4" />, badge: notifBadge },
          { id: 'communication', label: t('menu.parentComm', 'Parent Chat & Circulars'), icon: <MessageSquare className="w-4 h-4" /> },
          { id: 'settings', label: t('nav.settings', 'Settings'), icon: <Settings className="w-4 h-4" /> },
          { id: 'profile', label: t('menu.profile', 'My Profile'), icon: <User className="w-4 h-4" /> }
        ];

      case 'admin':
        return [
          { id: 'dashboard', label: t('menu.adminDashboard', 'Admin Command Center'), icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'safety', label: t('menu.fleet', 'Transport Fleet Monitor'), icon: <Bus className="w-4 h-4" /> },
          { id: 'notifications', label: t('nav.notifications', 'Notifications'), icon: <Bell className="w-4 h-4" />, badge: notifBadge },
          { id: 'communication', label: t('menu.broadcast', 'Broadcast Circulars'), icon: <MessageSquare className="w-4 h-4" /> },
          { id: 'settings', label: t('nav.settings', 'Settings'), icon: <Settings className="w-4 h-4" /> },
          { id: 'profile', label: t('menu.profile', 'My Profile'), icon: <User className="w-4 h-4" /> }
        ];

      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-white/70 backdrop-blur-xl border-r border-slate-200/80 hidden lg:flex flex-col justify-between p-4 sticky top-[65px] h-[calc(100vh-65px)] shadow-sm">
      <div className="space-y-4 overflow-y-auto pr-1">
        {/* Menu Section */}
        <div className="space-y-1.5">
          <p className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
            {t('nav.menu', 'Menu')}
          </p>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(item.id)}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#4F7CFF] text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 hover:text-[#1E293B] hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center gap-3 z-10 text-left">
                  <span className={isActive ? 'text-white' : 'text-slate-500'}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`z-10 text-[9px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap ${
                    item.badge === 'LIVE' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                    item.badge === 'AI' || item.badge === 'AI ALERT' || item.badge === 'AI DRAFT' ? 'bg-purple-100 text-[#8B5CF6] border border-purple-200' :
                    'bg-rose-100 text-[#EF4444] border border-rose-200'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Quick Action SOS Widget (Removed from Parent Dashboard as requested) */}
      {role !== 'parent' && (
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-4 rounded-3xl bg-rose-50/80 border border-rose-200 space-y-2.5 shadow-sm mt-3"
        >
          <div className="flex items-center gap-2 text-[#EF4444]">
            <AlertOctagon className="w-4 h-4 animate-bounce" />
            <span className="text-xs font-extrabold">{t('nav.safetyProtocols', 'Safety Protocols')}</span>
          </div>
          <p className="text-[11px] text-slate-600 leading-tight">
            {t('nav.safetyDesc', 'Instant campus panic alert & live transport tracking system active.')}
          </p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSosModalOpen(true)}
            className="w-full py-2.5 bg-[#EF4444] hover:bg-rose-600 text-white rounded-2xl text-xs font-extrabold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>{t('nav.triggerSos', 'Trigger Campus SOS')}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>
      )}
    </aside>
  );
};
