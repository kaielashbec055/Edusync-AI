import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../../context/AppContext';
import {
  Bell,
  BookOpen,
  Bus,
  AlertTriangle,
  HeartPulse,
  MessageSquare,
  CheckCheck,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const { role, notifications, markNotificationRead, setActiveTab } = useApp();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const roleNotifications = notifications.filter(n => !n.roles || n.roles.includes(role));
  const unreadCount = roleNotifications.filter(n => !n.read).length;

  const displayed = filter === 'unread'
    ? roleNotifications.filter(n => !n.read)
    : roleNotifications;

  const handleMarkAllRead = () => {
    roleNotifications.forEach(n => {
      if (!n.read) markNotificationRead(n.id);
    });
  };

  const handleOpenNotification = (id: string, targetTab?: string) => {
    markNotificationRead(id);
    if (targetTab) {
      setActiveTab(targetTab);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'academic': return <BookOpen className="w-5 h-5" />;
      case 'transport': return <Bus className="w-5 h-5" />;
      case 'alert': return <AlertTriangle className="w-5 h-5" />;
      case 'message': return <MessageSquare className="w-5 h-5" />;
      default: return <HeartPulse className="w-5 h-5" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'academic': return 'bg-purple-100 text-[#7C3AED] border-purple-200';
      case 'transport': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'alert': return 'bg-rose-100 text-rose-600 border-rose-200';
      case 'message': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
  };

  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header Banner */}
      <div className="p-6 rounded-3xl purple-gradient-hero text-white shadow-xl glow-purple flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 border border-white/25">
            <Bell className="w-3.5 h-3.5 text-amber-300" /> {roleLabel} Notification Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">{roleLabel} Notifications & Quick Navigation</h1>
          <p className="text-xs text-purple-100 font-medium">
            Click any notification to jump directly to its source block (e.g. Homework & Tests, Attendance Marker, Fee Portal, Bus GPS).
          </p>
        </div>

        <button
          type="button"
          onClick={handleMarkAllRead}
          disabled={unreadCount === 0}
          className="px-4 py-2.5 rounded-2xl bg-white hover:bg-purple-50 disabled:opacity-60 text-[#7C3AED] font-extrabold text-xs shadow-sm flex items-center gap-2 cursor-pointer shrink-0"
        >
          <CheckCheck className="w-4 h-4" />
          <span>Mark All Read ({unreadCount})</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex bg-white p-1 rounded-2xl border border-purple-100 shadow-xs text-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl font-black cursor-pointer ${
              filter === 'all' ? 'bg-[#7C3AED] text-white' : 'text-purple-900 hover:bg-purple-50'
            }`}
          >
            All ({roleNotifications.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-xl font-black cursor-pointer ${
              filter === 'unread' ? 'bg-[#7C3AED] text-white' : 'text-purple-900 hover:bg-purple-50'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
        <span className="text-xs font-bold text-purple-200 sm:text-purple-700 bg-white px-3 py-1.5 rounded-xl border border-purple-100">
          Showing {roleLabel}-specific alerts only
        </span>
      </div>

      {/* Notifications Feed */}
      <div className="space-y-3">
        {displayed.length === 0 ? (
          <div className="p-10 rounded-3xl clay-card text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
            <h3 className="font-black text-base text-[#1E1B4B]">All Caught Up!</h3>
            <p className="text-xs text-purple-700 font-medium">No unread notifications for your {roleLabel} account.</p>
          </div>
        ) : (
          displayed.map((n) => (
            <motion.div
              key={n.id}
              whileHover={{ scale: 1.005 }}
              onClick={() => handleOpenNotification(n.id, n.targetTab)}
              className={`p-5 rounded-3xl clay-card border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                !n.read ? 'border-[#7C3AED]/40 ring-1 ring-purple-200' : 'border-purple-100 opacity-90'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${getColor(n.type)}`}>
                  {getIcon(n.type)}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-[#7C3AED] inline-block" />
                    )}
                    <h3 className="font-black text-sm text-[#1E1B4B]">{n.title}</h3>
                    {n.sourceLabel && (
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-[#7C3AED] text-[10px] font-black">
                        {n.sourceLabel}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-slate-400 font-bold block">{n.timestamp}</span>
                </div>
              </div>

              {n.targetTab && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenNotification(n.id, n.targetTab);
                  }}
                  className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-[#7C3AED] text-[#7C3AED] hover:text-white border border-purple-200 text-xs font-black transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <span>Go to {n.sourceLabel || 'Block'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
};
