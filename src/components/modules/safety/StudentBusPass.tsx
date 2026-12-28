import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../../context/AppContext';
import {
  IdCard,
  Bus,
  Calendar,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle2,
  QrCode,
  ShieldCheck,
  Phone
} from 'lucide-react';

export const StudentBusPass: React.FC = () => {
  const { studentBusPass, user } = useApp();
  const [simulateExpired, setSimulateExpired] = useState(false);

  const effectiveValidUntil = simulateExpired ? '2026-01-15' : studentBusPass.validUntil;
  const todayStr = new Date().toISOString().split('T')[0];
  const validDate = new Date(effectiveValidUntil);
  const todayDate = new Date(todayStr);
  const diffDays = Math.ceil((validDate.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24));

  const isExpired = diffDays < 0;
  const isExpiringSoon = diffDays >= 0 && diffDays <= 15;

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
            <IdCard className="w-3.5 h-3.5 text-amber-300" /> Official Digital School Bus Pass
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Student Bus Pass</h1>
          <p className="text-xs text-purple-100 font-medium">
            Present this digital pass when boarding your school bus. Automatic renewal alerts appear if validity expires.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSimulateExpired(!simulateExpired)}
          className="px-4 py-2 rounded-2xl bg-white/95 hover:bg-white text-[#7C3AED] font-extrabold text-xs shadow-sm cursor-pointer shrink-0"
        >
          {simulateExpired ? 'Restore Valid Pass' : 'Preview Expiry Intimation'}
        </button>
      </div>

      {/* Expiry / Renewal Intimation Banner */}
      {isExpired && (
        <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-black text-sm">Intimation: Your School Bus Pass Has Expired!</h3>
              <p className="text-xs text-rose-800 font-medium mt-0.5">
                Bus Pass <strong>{studentBusPass.passNumber}</strong> crossed its validity date ({effectiveValidUntil}). Please inform your parent or contact the Transport Incharge immediately to renew it.
              </p>
            </div>
          </div>
          <a
            href={`tel:${studentBusPass.inchargePhone}`}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shrink-0 inline-flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5" /> Call Incharge
          </a>
        </div>
      )}

      {isExpiringSoon && !isExpired && (
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-900 flex items-start gap-3 shadow-sm">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-black text-sm">Renewal Reminder: Bus Pass Expiring Soon</h3>
            <p className="text-xs text-amber-800 font-medium mt-0.5">
              Your bus pass expires in <strong>{diffDays} day(s)</strong> (on {effectiveValidUntil}). Please arrange renewal before expiry.
            </p>
          </div>
        </div>
      )}

      {/* Main Digital Bus Pass Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl clay-card border-2 border-purple-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-purple-100">
            <div className="flex items-center gap-4">
              <img
                src={user.avatar}
                alt={studentBusPass.studentName}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#7C3AED]/30 shadow-sm"
              />
              <div>
                <p className="text-[10px] font-black uppercase text-purple-700 tracking-wider">Pass Holder</p>
                <h2 className="text-xl font-black text-[#1E1B4B]">{studentBusPass.studentName}</h2>
                <p className="text-xs font-bold text-slate-600">{studentBusPass.grade} • Roll: {studentBusPass.rollNo}</p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className={`px-3 py-1 rounded-full text-xs font-black inline-flex items-center gap-1.5 border ${
                isExpired
                  ? 'bg-rose-100 text-rose-800 border-rose-300'
                  : isExpiringSoon
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : 'bg-emerald-100 text-emerald-800 border-emerald-300'
              }`}>
                {isExpired ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                <span>{isExpired ? 'EXPIRED — RENEW NOW' : isExpiringSoon ? 'EXPIRING SOON' : 'ACTIVE PASS'}</span>
              </span>
              <p className="text-[11px] font-black text-[#7C3AED] mt-1.5">Pass No: {studentBusPass.passNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-1">
              <span className="text-[10px] font-bold text-purple-700 uppercase flex items-center gap-1">
                <IdCard className="w-3.5 h-3.5" /> Bus Pass Number
              </span>
              <p className="text-base font-black text-[#1E1B4B]">{studentBusPass.passNumber}</p>
            </div>

            <div className={`p-4 rounded-2xl border space-y-1 ${
              isExpired ? 'bg-rose-50 border-rose-200' : 'bg-emerald-50 border-emerald-200'
            }`}>
              <span className={`text-[10px] font-bold uppercase flex items-center gap-1 ${
                isExpired ? 'text-rose-700' : 'text-emerald-700'
              }`}>
                <Calendar className="w-3.5 h-3.5" /> Validity Date
              </span>
              <p className={`text-base font-black ${isExpired ? 'text-rose-700' : 'text-emerald-800'}`}>
                Valid Until: {effectiveValidUntil}
              </p>
              <p className="text-[10px] text-slate-600 font-semibold">Issued on: {studentBusPass.issuedDate}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-purple-100 space-y-1">
              <span className="text-[10px] font-bold text-purple-700 uppercase flex items-center gap-1">
                <Bus className="w-3.5 h-3.5" /> Assigned Bus & Route
              </span>
              <p className="font-black text-[#1E1B4B]">{studentBusPass.busNumber}</p>
              <p className="text-[11px] text-purple-700 font-bold">{studentBusPass.routeNumber} — {studentBusPass.routeName}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-purple-100 space-y-1">
              <span className="text-[10px] font-bold text-purple-700 uppercase flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Boarding Stop & Time
              </span>
              <p className="font-black text-[#1E1B4B]">{studentBusPass.boardingStop}</p>
              <p className="text-[11px] text-purple-700 font-bold flex items-center gap-1">
                <Clock className="w-3 h-3" /> Morning Pickup: {studentBusPass.boardingTime}
              </p>
            </div>
          </div>
        </div>

        {/* Right: QR Verification & Help Contacts */}
        <div className="space-y-4">
          <div className="p-6 rounded-3xl clay-card text-center space-y-3">
            <div className="w-36 h-36 mx-auto rounded-2xl bg-purple-50 border-2 border-dashed border-purple-200 flex items-center justify-center">
              <QrCode className="w-24 h-24 text-[#1E1B4B]" />
            </div>
            <p className="text-xs font-black text-[#1E1B4B] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified Digital Bus Pass
            </p>
            <p className="text-[11px] text-slate-500 font-medium">
              Scan code during morning pickup and afternoon drop-off.
            </p>
          </div>

          <div className="p-5 rounded-3xl clay-card space-y-2.5 text-xs">
            <h4 className="font-black text-sm text-[#1E1B4B]">Transport Helpdesk</h4>
            <div className="p-3 rounded-xl bg-purple-50/60 border border-purple-100">
              <p className="text-[10px] font-bold text-purple-700 uppercase">Bus Incharge</p>
              <p className="font-black text-[#1E1B4B]">{studentBusPass.inchargeName}</p>
              <a href={`tel:${studentBusPass.inchargePhone}`} className="text-[#7C3AED] font-bold hover:underline">{studentBusPass.inchargePhone}</a>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <p className="text-[10px] font-bold text-emerald-700 uppercase">Bus Driver</p>
              <p className="font-black text-[#1E1B4B]">{studentBusPass.driverName}</p>
              <a href={`tel:${studentBusPass.driverPhone}`} className="text-emerald-700 font-bold hover:underline">{studentBusPass.driverPhone}</a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
