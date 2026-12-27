import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../../context/AppContext';
import { AssessmentCategory } from '../../../types';
import {
  BookOpen,
  Award,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  Send,
  Wand2,
  Copy,
  Check,
  Download,
  Trash2,
  Users,
  FileText
} from 'lucide-react';

interface StudentSubmissionRecord {
  id: string;
  name: string;
  roll: string;
  status: 'completed' | 'pending' | 'overdue';
  submittedAt?: string;
  score?: string;
}

interface GeneratedQuestion {
  id: string;
  section: string;
  type: 'MCQ' | 'Short Answer' | 'Analytical / Problem';
  marks: number;
  question: string;
  hint: string;
}

const CLASS_STUDENTS = [
  { id: 's1', name: 'Aarav Sharma', roll: '8A-01' },
  { id: 's2', name: 'Diya Patel', roll: '8A-02' },
  { id: 's3', name: 'Vivaan Singh', roll: '8A-03' },
  { id: 's4', name: 'Ananya Gupta', roll: '8A-04' },
  { id: 's5', name: 'Rohan Nair', roll: '8A-05' },
  { id: 's6', name: 'Meera Krishnan', roll: '8A-06' }
];

const CATEGORIES: AssessmentCategory[] = [
  'Class Test',
  'Unit Test',
  'Weekly Test',
  'Monthly Test',
  'Home Test',
  'Model Examination',
  'Internal Assessment'
];

function buildDraftQuestionsFromPrompt(
  prompt: string,
  subject: string,
  standard: string,
  difficulty: string,
  count: number,
  draftType: 'test' | 'homework'
): GeneratedQuestion[] {
  const cleanPrompt = prompt.trim() || `${subject} Core Concepts`;
  // Extract meaningful topic phrases from prompt
  const words = cleanPrompt
    .replace(/[^\w\s,'-]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 3 && !['with', 'that', 'this', 'from', 'have', 'about', 'prepare', 'draft', 'test', 'homework', 'questions', 'students', 'exam', 'generate'].includes(w.toLowerCase()));
  const topicKeywords = Array.from(new Set(words)).slice(0, 4);
  const focusTopic = topicKeywords.length > 0 ? topicKeywords.join(', ') : cleanPrompt;
  const kw = (idx: number) => topicKeywords[idx % Math.max(topicKeywords.length, 1)] || subject;

  const difficultyLabel = difficulty === 'Mixed' ? 'Balanced' : difficulty;
  const baseMarks = draftType === 'homework' ? 5 : 2;

  const templates: GeneratedQuestion[] = [
    {
      id: 'q1',
      section: 'Section A — Objective / MCQ',
      type: 'MCQ',
      marks: baseMarks,
      question: `Which of the following best defines the fundamental principle of ${kw(0)} in ${subject} (${standard})?\n  A) Primary definition based on standard ${subject} laws\n  B) Reverse approximation without boundary conditions\n  C) Empirical observation independent of variables\n  D) None of the above`,
      hint: `Key Concept: Review the core definition of ${kw(0)} covered in class notes.`
    },
    {
      id: 'q2',
      section: 'Section A — Objective / MCQ',
      type: 'MCQ',
      marks: baseMarks,
      question: `In a ${difficultyLabel.toLowerCase()} scenario involving ${kw(1)}, if the primary parameter is doubled, what is the expected outcome?\n  A) Remains unchanged\n  B) Scales proportionally according to the governing rule\n  C) Becomes zero immediately\n  D) Cannot be determined`,
      hint: `Verify the proportionality relationship tied to ${kw(1)}.`
    },
    {
      id: 'q3',
      section: 'Section B — Short Answer',
      type: 'Short Answer',
      marks: draftType === 'homework' ? 10 : 4,
      question: `Briefly explain the relationship between ${kw(0)} and ${kw(1)} in the context of "${cleanPrompt}". Support your answer with one clear example.`,
      hint: `Look for concise definitions plus one accurate real-world or textbook example.`
    },
    {
      id: 'q4',
      section: 'Section B — Short Answer',
      type: 'Short Answer',
      marks: draftType === 'homework' ? 10 : 4,
      question: `Differentiate between two common cases or methods encountered while solving ${kw(2)} problems in ${standard} ${subject}.`,
      hint: `Award marks for at least 2 structured comparison points in a table or bullets.`
    },
    {
      id: 'q5',
      section: 'Section C — Analytical / Application',
      type: 'Analytical / Problem',
      marks: draftType === 'homework' ? 15 : 8,
      question: `Apply the concepts of ${focusTopic} to solve a ${difficultyLabel.toLowerCase()} multi-step problem: clearly state the given data, formulate the step-by-step derivation, and verify your final answer with proper units/justification.`,
      hint: `Rubric: Given data (20%), Method & steps (50%), Final verified answer (30%).`
    },
    {
      id: 'q6',
      section: 'Section C — Analytical / Application',
      type: 'Analytical / Problem',
      marks: draftType === 'homework' ? 10 : 6,
      question: `Analyze a real-world case study based on "${cleanPrompt}". How does understanding ${kw(0)} help resolve practical challenges faced in this scenario?`,
      hint: `Evaluate logical reasoning, terminology accuracy, and clarity of conclusion.`
    },
    {
      id: 'q7',
      section: 'Section B — Short Answer',
      type: 'Short Answer',
      marks: 4,
      question: `Identify one frequent mistake students make when working on ${kw(1)} and demonstrate how to correct it step by step.`,
      hint: `Checks conceptual mastery and self-verification skills.`
    },
    {
      id: 'q8',
      section: 'Section C — Analytical / Problem',
      type: 'Analytical / Problem',
      marks: 8,
      question: `Create a labeled diagram, flowchart, or structured outline summarizing "${cleanPrompt}", highlighting how ${kw(0)}, ${kw(1)}, and ${kw(2)} connect together.`,
      hint: `Reward clarity, accurate labeling, and logical progression.`
    },
    {
      id: 'q9',
      section: 'Section A — Objective / MCQ',
      type: 'MCQ',
      marks: 2,
      question: `True or False (with brief justification): All standard ${subject} rules for ${kw(0)} apply identically under ${difficultyLabel.toLowerCase()} boundary conditions in "${cleanPrompt}".`,
      hint: `Expect justification mentioning any exceptions or assumptions.`
    },
    {
      id: 'q10',
      section: 'Section C — Analytical / Problem',
      type: 'Analytical / Problem',
      marks: 10,
      question: `Exam Prep Challenge (${standard}): Design your own practice problem based on "${cleanPrompt}" and provide the complete worked-out solution.`,
      hint: `Encourages deep synthesis and independent examination readiness.`
    }
  ];

  return templates.slice(0, Math.min(count, templates.length));
}

export const TeacherHomeworkAndTests: React.FC = () => {
  const { user, homeworkList, testList, addHomework, addTest, publishTestResult } = useApp();
  const [activeTab, setActiveTab] = useState<'tracker' | 'post' | 'ai_draft'>('tracker');
  const [trackerView, setTrackerView] = useState<'homework' | 'tests'>('homework');
  const [expandedId, setExpandedId] = useState<string | null>(homeworkList[0]?.id || null);

  // Post Homework / Test Form State
  const [postType, setPostType] = useState<'homework' | 'test'>('homework');
  const [hwTitle, setHwTitle] = useState('');
  const [hwSubject, setHwSubject] = useState('Mathematics');
  const [hwDueDate, setHwDueDate] = useState('2026-06-02');
  const [hwMaxScore, setHwMaxScore] = useState(50);
  const [hwPriority, setHwPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [hwInstructions, setHwInstructions] = useState('');

  const [tstTitle, setTstTitle] = useState('');
  const [tstCategory, setTstCategory] = useState<AssessmentCategory>('Unit Test');
  const [tstSubject, setTstSubject] = useState('Mathematics');
  const [tstDate, setTstDate] = useState('2026-06-05');
  const [tstTime, setTstTime] = useState('09:30 AM - 10:30 AM');
  const [tstDuration, setTstDuration] = useState('60 Mins');
  const [tstMaxMarks, setTstMaxMarks] = useState(50);
  const [tstSyllabus, setTstSyllabus] = useState('');
  const [postSuccess, setPostSuccess] = useState<string | null>(null);

  // AI Test & Homework Draft Generator State
  const [draftType, setDraftType] = useState<'test' | 'homework'>('test');
  const [draftSubject, setDraftSubject] = useState('Mathematics');
  const [draftStandard, setDraftStandard] = useState('8th Standard');
  const [draftDifficulty, setDraftDifficulty] = useState<'Easy' | 'Medium' | 'Hard' | 'Mixed'>('Mixed');
  const [draftCount, setDraftCount] = useState(5);
  const [draftPrompt, setDraftPrompt] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedQuestion[]>([]);
  const [copied, setCopied] = useState(false);
  const [publishedDraftMsg, setPublishedDraftMsg] = useState<string | null>(null);

  const getMockStudentRecordsForItem = (itemId: string, isHw: boolean, hwStatus?: string): StudentSubmissionRecord[] => {
    const hash = itemId.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    return CLASS_STUDENTS.map((s, idx) => {
      if (isHw && idx === 0 && (hwStatus === 'submitted' || hwStatus === 'graded')) {
        return { ...s, status: 'completed', submittedAt: 'Today, Just now', score: '95%' };
      }
      const mod = (hash + idx) % 4;
      if (mod === 0 || mod === 1 || mod === 2) {
        return {
          ...s,
          status: 'completed',
          submittedAt: idx % 2 === 0 ? 'Yesterday, 06:15 PM' : '2 days ago',
          score: `${82 + ((hash + idx * 3) % 16)}%`
        };
      }
      return {
        ...s,
        status: idx === 5 && hwStatus === 'overdue' ? 'overdue' : 'pending'
      };
    });
  };

  const handlePostHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hwTitle.trim()) return;
    addHomework({
      title: hwTitle.trim(),
      subject: hwSubject,
      teacherName: user.name,
      assignedDate: new Date().toISOString().split('T')[0],
      dueDate: hwDueDate,
      instructions: hwInstructions.trim() || 'Complete all exercises neatly and submit before the due date.',
      maxScore: hwMaxScore,
      priority: hwPriority
    });
    setPostSuccess(`Homework "${hwTitle.trim()}" posted live! Students can now see it on their dashboard.`);
    setHwTitle('');
    setHwInstructions('');
    setTimeout(() => setPostSuccess(null), 4000);
  };

  const handlePostTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tstTitle.trim()) return;
    addTest({
      title: tstTitle.trim(),
      category: tstCategory,
      subject: tstSubject,
      teacherName: user.name,
      testDate: tstDate,
      testTime: tstTime,
      duration: tstDuration,
      maxMarks: tstMaxMarks,
      syllabus: tstSyllabus.trim() || 'As announced in class.',
      status: 'upcoming',
      isPublished: false
    });
    setPostSuccess(`${tstCategory} "${tstTitle.trim()}" posted live! Students can now view the schedule and syllabus.`);
    setTstTitle('');
    setTstSyllabus('');
    setTimeout(() => setPostSuccess(null), 4000);
  };

  const handleGenerateDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftPrompt.trim()) return;
    setIsGenerating(true);
    setPublishedDraftMsg(null);
    setTimeout(() => {
      const qs = buildDraftQuestionsFromPrompt(
        draftPrompt,
        draftSubject,
        draftStandard,
        draftDifficulty,
        draftCount,
        draftType
      );
      setGeneratedQuestions(qs);
      setDraftTitle(
        draftType === 'test'
          ? `AI Draft Test: ${draftPrompt.slice(0, 48)}`
          : `AI Draft Homework: ${draftPrompt.slice(0, 48)}`
      );
      setIsGenerating(false);
    }, 650);
  };

  const updateQuestionText = (id: string, newText: string) => {
    setGeneratedQuestions(prev => prev.map(q => q.id === id ? { ...q, question: newText } : q));
  };

  const removeQuestion = (id: string) => {
    setGeneratedQuestions(prev => prev.filter(q => q.id !== id));
  };

  const addCustomQuestion = () => {
    setGeneratedQuestions(prev => [
      ...prev,
      {
        id: `q_custom_${Date.now()}`,
        section: 'Section C — Custom Question',
        type: 'Short Answer',
        marks: 5,
        question: 'Type your custom question here...',
        hint: 'Add grading rubric or answer key hint.'
      }
    ]);
  };

  const totalDraftMarks = generatedQuestions.reduce((sum, q) => sum + q.marks, 0);

  const formatDraftAsText = () => {
    const header = `${draftTitle || 'EduSync AI Draft'}\nSubject: ${draftSubject} | Standard: ${draftStandard} | Difficulty: ${draftDifficulty} | Total Marks: ${totalDraftMarks}\nPrompt: ${draftPrompt}\n${'='.repeat(60)}\n\n`;
    const body = generatedQuestions
      .map((q, i) => `Q${i + 1}. [${q.type} - ${q.marks} Marks]\n${q.question}\n   Hint / Rubric: ${q.hint}\n`)
      .join('\n');
    return header + body;
  };

  const handleCopyDraft = () => {
    navigator.clipboard?.writeText(formatDraftAsText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadDraft = () => {
    const blob = new Blob([formatDraftAsText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${draftType}_draft_${draftSubject.toLowerCase().replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePublishDraftToStudents = () => {
    if (generatedQuestions.length === 0) return;
    const summaryText = generatedQuestions
      .map((q, i) => `Q${i + 1} (${q.marks}m): ${q.question.split('\n')[0]}`)
      .join(' | ');

    if (draftType === 'homework') {
      addHomework({
        title: draftTitle || `AI Homework Draft: ${draftSubject}`,
        subject: draftSubject,
        teacherName: user.name,
        assignedDate: new Date().toISOString().split('T')[0],
        dueDate: hwDueDate,
        instructions: summaryText,
        maxScore: totalDraftMarks || 50,
        priority: 'high'
      });
      setPublishedDraftMsg('Draft homework published directly to Student Homework & Tests hub!');
    } else {
      addTest({
        title: draftTitle || `AI Practice Test: ${draftSubject}`,
        category: 'Home Test',
        subject: draftSubject,
        teacherName: user.name,
        testDate: tstDate,
        testTime: 'Flexible Prep / Home Test',
        duration: `${Math.max(30, generatedQuestions.length * 10)} Mins`,
        maxMarks: totalDraftMarks || 50,
        syllabus: `${draftPrompt} — ${generatedQuestions.length} AI-generated questions`,
        status: 'upcoming',
        isPublished: false,
        questions: generatedQuestions.map((q, i) => `Q${i + 1}. (${q.marks}m) ${q.question}`)
      });
      setPublishedDraftMsg('AI Test Draft published directly to Student Tests & Assessments for exam prep!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Top Banner */}
      <div className="p-6 rounded-3xl purple-gradient-hero text-white shadow-xl glow-purple flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 border border-white/25">
            <BookOpen className="w-3.5 h-3.5 text-amber-300" /> Educator Console • Homework & Tests
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Homework, Tests & AI Draft Generator</h1>
          <p className="text-xs text-purple-100 font-medium max-w-2xl">
            Track which students completed or missed each task, post new homework/tests live to student dashboards, and generate AI-powered test & homework drafts from a prompt.
          </p>
        </div>
      </div>

      {/* Primary 3-Tab Switcher */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-purple-100 shadow-sm text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('tracker')}
          className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'tracker'
              ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white shadow-sm'
              : 'text-purple-900 hover:bg-purple-50'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Completion Tracker</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('post')}
          className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'post'
              ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white shadow-sm'
              : 'text-purple-900 hover:bg-purple-50'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>Post Homework / Test</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ai_draft')}
          className={`flex-1 min-w-[180px] py-2.5 px-4 rounded-xl font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'ai_draft'
              ? 'bg-gradient-to-r from-indigo-600 to-[#7C3AED] text-white shadow-sm'
              : 'text-purple-900 hover:bg-purple-50'
          }`}
        >
          <Wand2 className="w-4 h-4" />
          <span>AI Draft Generator</span>
          <span className={`text-[9px] px-2 py-0.5 rounded-full font-black ${
            activeTab === 'ai_draft' ? 'bg-white/25 text-white' : 'bg-purple-100 text-[#7C3AED]'
          }`}>AI</span>
        </button>
      </div>

      {/* TAB 1: COMPLETION TRACKER */}
      {activeTab === 'tracker' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex bg-purple-50 p-1 rounded-xl border border-purple-100 text-xs">
              <button
                type="button"
                onClick={() => setTrackerView('homework')}
                className={`px-4 py-1.5 rounded-lg font-black cursor-pointer ${
                  trackerView === 'homework' ? 'bg-[#7C3AED] text-white' : 'text-purple-900'
                }`}
              >
                Homework ({homeworkList.length})
              </button>
              <button
                type="button"
                onClick={() => setTrackerView('tests')}
                className={`px-4 py-1.5 rounded-lg font-black cursor-pointer ${
                  trackerView === 'tests' ? 'bg-[#7C3AED] text-white' : 'text-purple-900'
                }`}
              >
                Tests ({testList.length})
              </button>
            </div>
            <p className="text-xs font-bold text-purple-800">
              Click any item below to see which students completed it.
            </p>
          </div>

          {trackerView === 'homework' ? (
            <div className="space-y-3">
              {homeworkList.map((hw) => {
                const records = getMockStudentRecordsForItem(hw.id, true, hw.status);
                const doneCount = records.filter(r => r.status === 'completed').length;
                const isExpanded = expandedId === hw.id;
                return (
                  <div key={hw.id} className="p-5 rounded-3xl clay-card space-y-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : hw.id)}
                      className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-md bg-purple-100 text-[#7C3AED] text-[10px] font-black">
                            {hw.subject}
                          </span>
                          <span className="text-[11px] font-bold text-slate-500">Due: {hw.dueDate}</span>
                          <span className="text-[11px] font-bold text-purple-700">Max: {hw.maxScore} pts</span>
                        </div>
                        <h3 className="font-black text-sm sm:text-base text-[#1E1B4B]">{hw.title}</h3>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">
                          {doneCount} / {records.length} Completed
                        </span>
                        <span className="text-xs font-black text-[#7C3AED]">
                          {isExpanded ? 'Hide ▲' : 'View Students ▼'}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="pt-3 border-t border-purple-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {records.map(r => (
                          <div
                            key={r.id}
                            className={`p-3 rounded-2xl border text-xs flex items-center justify-between ${
                              r.status === 'completed'
                                ? 'bg-emerald-50/70 border-emerald-200'
                                : r.status === 'overdue'
                                ? 'bg-rose-50/70 border-rose-200'
                                : 'bg-amber-50/70 border-amber-200'
                            }`}
                          >
                            <div>
                              <p className="font-black text-[#1E1B4B]">{r.name}</p>
                              <p className="text-[10px] text-slate-600 font-bold">
                                {r.roll} {r.submittedAt ? `• ${r.submittedAt}` : ''}
                              </p>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black capitalize ${
                              r.status === 'completed'
                                ? 'bg-emerald-600 text-white'
                                : r.status === 'overdue'
                                ? 'bg-rose-500 text-white'
                                : 'bg-amber-500 text-white'
                            }`}>
                              {r.status === 'completed' ? `Done ${r.score || ''}` : r.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              {testList.map((t) => {
                const records = getMockStudentRecordsForItem(t.id, false);
                const doneCount = t.status === 'upcoming' ? 0 : records.filter(r => r.status === 'completed').length;
                const isExpanded = expandedId === t.id;
                return (
                  <div key={t.id} className="p-5 rounded-3xl clay-card space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : t.id)}
                        className="text-left space-y-1 cursor-pointer flex-1"
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-black">
                            {t.category}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-md bg-purple-100 text-[#7C3AED] text-[10px] font-black">
                            {t.subject}
                          </span>
                          <span className="text-[11px] font-bold text-slate-500">{t.testDate} • Max {t.maxMarks}</span>
                        </div>
                        <h3 className="font-black text-sm sm:text-base text-[#1E1B4B]">{t.title}</h3>
                      </button>

                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-black ${
                          t.status === 'upcoming' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {t.status === 'upcoming' ? 'Upcoming' : `${doneCount} / ${records.length} Completed`}
                        </span>

                        {t.isPublished ? (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-black flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Published
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => publishTestResult(t.id)}
                            className="px-3 py-1 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[11px] font-black cursor-pointer"
                          >
                            Publish Results
                          </button>
                        )}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="pt-3 border-t border-purple-100 space-y-2.5">
                        <p className="text-xs text-purple-900 font-medium">
                          <strong>Syllabus:</strong> {t.syllabus}
                        </p>
                        {t.status === 'upcoming' ? (
                          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 flex items-center gap-2">
                            <Clock className="w-4 h-4 text-amber-600" />
                            <span>Scheduled for {t.testDate} ({t.testTime}). Student completion records appear once the test starts.</span>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                            {records.map(r => (
                              <div
                                key={r.id}
                                className={`p-3 rounded-2xl border text-xs flex items-center justify-between ${
                                  r.status === 'completed' ? 'bg-emerald-50/70 border-emerald-200' : 'bg-amber-50/70 border-amber-200'
                                }`}
                              >
                                <div>
                                  <p className="font-black text-[#1E1B4B]">{r.name}</p>
                                  <p className="text-[10px] text-slate-600 font-bold">{r.roll}</p>
                                </div>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                  r.status === 'completed' ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                                }`}>
                                  {r.status === 'completed' ? `Completed (${r.score})` : 'Pending'}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: POST HOMEWORK OR TEST */}
      {activeTab === 'post' && (
        <div className="p-6 rounded-3xl clay-card space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-100 pb-4">
            <div>
              <h2 className="text-lg font-black text-[#1E1B4B]">Post Live to Student Dashboard</h2>
              <p className="text-xs text-purple-700 font-medium">
                Published items immediately appear in the student's Homework & Tests blocks.
              </p>
            </div>
            <div className="flex bg-purple-50 p-1 rounded-xl border border-purple-100 text-xs">
              <button
                type="button"
                onClick={() => setPostType('homework')}
                className={`px-4 py-2 rounded-lg font-black cursor-pointer ${
                  postType === 'homework' ? 'bg-[#7C3AED] text-white' : 'text-purple-900'
                }`}
              >
                New Homework
              </button>
              <button
                type="button"
                onClick={() => setPostType('test')}
                className={`px-4 py-2 rounded-lg font-black cursor-pointer ${
                  postType === 'test' ? 'bg-[#7C3AED] text-white' : 'text-purple-900'
                }`}
              >
                New Test
              </button>
            </div>
          </div>

          {postSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-2xl text-xs font-extrabold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{postSuccess}</span>
            </div>
          )}

          {postType === 'homework' ? (
            <form onSubmit={handlePostHomework} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-bold text-purple-900 mb-1">Homework Title *</label>
                <input
                  type="text"
                  value={hwTitle}
                  onChange={(e) => setHwTitle(e.target.value)}
                  placeholder="Enter homework title (e.g. Quadratic Equations Practice Set #5)"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Subject</label>
                <input
                  type="text"
                  value={hwSubject}
                  onChange={(e) => setHwSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Due Date</label>
                <input
                  type="date"
                  value={hwDueDate}
                  onChange={(e) => setHwDueDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Maximum Marks / Points</label>
                <input
                  type="number"
                  value={hwMaxScore}
                  onChange={(e) => setHwMaxScore(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Priority</label>
                <select
                  value={hwPriority}
                  onChange={(e) => setHwPriority(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold text-purple-900 mb-1">Instructions & Questions *</label>
                <textarea
                  rows={4}
                  value={hwInstructions}
                  onChange={(e) => setHwInstructions(e.target.value)}
                  placeholder="Enter instructions or homework questions for students..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-medium focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white font-black text-xs shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Post Homework to Students
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handlePostTest} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-bold text-purple-900 mb-1">Test Title *</label>
                <input
                  type="text"
                  value={tstTitle}
                  onChange={(e) => setTstTitle(e.target.value)}
                  placeholder="Enter test title (e.g. Unit Test 3: Forces & Motion)"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Assessment Category</label>
                <select
                  value={tstCategory}
                  onChange={(e) => setTstCategory(e.target.value as AssessmentCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Subject</label>
                <input
                  type="text"
                  value={tstSubject}
                  onChange={(e) => setTstSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Test Date</label>
                <input
                  type="date"
                  value={tstDate}
                  onChange={(e) => setTstDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Time Window</label>
                <input
                  type="text"
                  value={tstTime}
                  onChange={(e) => setTstTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Duration</label>
                <input
                  type="text"
                  value={tstDuration}
                  onChange={(e) => setTstDuration(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Maximum Marks</label>
                <input
                  type="number"
                  value={tstMaxMarks}
                  onChange={(e) => setTstMaxMarks(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold text-purple-900 mb-1">Syllabus / Topics Covered *</label>
                <textarea
                  rows={3}
                  value={tstSyllabus}
                  onChange={(e) => setTstSyllabus(e.target.value)}
                  placeholder="Enter chapters, topics, or preparation guidelines..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-medium focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white font-black text-xs shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Award className="w-4 h-4" /> Post Test Schedule to Students
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* TAB 3: AI TEST & HOMEWORK DRAFT GENERATOR */}
      {activeTab === 'ai_draft' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Prompt Configuration Panel */}
          <form onSubmit={handleGenerateDraft} className="lg:col-span-2 p-6 rounded-3xl clay-card space-y-4 text-xs h-fit">
            <div className="flex items-center gap-2.5 pb-3 border-b border-purple-100">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-[#7C3AED] text-white flex items-center justify-center shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-black text-base text-[#1E1B4B]">AI Draft Generator</h2>
                <p className="text-[11px] text-purple-700 font-medium">Generate exam-prep questions from a prompt</p>
              </div>
            </div>

            <div>
              <label className="block font-bold text-purple-900 mb-1">Draft Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDraftType('test')}
                  className={`py-2 rounded-xl font-black border cursor-pointer ${
                    draftType === 'test'
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-purple-50 text-purple-900 border-purple-200'
                  }`}
                >
                  Test Question Draft
                </button>
                <button
                  type="button"
                  onClick={() => setDraftType('homework')}
                  className={`py-2 rounded-xl font-black border cursor-pointer ${
                    draftType === 'homework'
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-purple-50 text-purple-900 border-purple-200'
                  }`}
                >
                  Homework Draft
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-purple-900 mb-1">Subject</label>
                <input
                  type="text"
                  value={draftSubject}
                  onChange={(e) => setDraftSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Standard</label>
                <select
                  value={draftStandard}
                  onChange={(e) => setDraftStandard(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                >
                  {['5th Standard', '6th Standard', '7th Standard', '8th Standard', '9th Standard', '10th Standard', '11th Standard', '12th Standard'].map(std => (
                    <option key={std} value={std}>{std}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-purple-900 mb-1">Difficulty</label>
                <select
                  value={draftDifficulty}
                  onChange={(e) => setDraftDifficulty(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-purple-900 mb-1">Question Count</label>
                <select
                  value={draftCount}
                  onChange={(e) => setDraftCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-semibold focus:outline-none focus:border-[#7C3AED]"
                >
                  <option value={3}>3 Questions</option>
                  <option value={5}>5 Questions</option>
                  <option value={8}>8 Questions</option>
                  <option value={10}>10 Questions</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-purple-900 mb-1">Teacher Prompt *</label>
              <textarea
                rows={4}
                value={draftPrompt}
                onChange={(e) => setDraftPrompt(e.target.value)}
                placeholder="e.g. Quadratic equations, factoring, discriminant, and word problems for mid-term examination prep..."
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-[#1E1B4B] font-medium focus:outline-none focus:border-[#7C3AED]"
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-[#7C3AED] hover:from-indigo-700 text-white font-black text-xs shadow-md glow-purple flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Wand2 className="w-4 h-4" />
              <span>{isGenerating ? 'Generating Draft Questions...' : `Generate ${draftType === 'test' ? 'Test' : 'Homework'} Draft`}</span>
            </button>
          </form>

          {/* Generated Draft Output Panel */}
          <div className="lg:col-span-3 p-6 rounded-3xl clay-card space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-purple-100">
              <div>
                <h3 className="font-black text-base text-[#1E1B4B] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#7C3AED]" />
                  <span>Generated Question Draft</span>
                </h3>
                <p className="text-[11px] text-purple-700 font-medium">
                  {generatedQuestions.length > 0
                    ? `${generatedQuestions.length} editable questions • Total Marks: ${totalDraftMarks}`
                    : 'Enter a prompt on the left to generate a ready-to-use draft.'}
                </p>
              </div>
              {generatedQuestions.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="px-3 py-1.5 rounded-xl bg-purple-100 hover:bg-purple-200 text-purple-900 text-[11px] font-black flex items-center gap-1 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadDraft}
                    className="px-3 py-1.5 rounded-xl bg-purple-100 hover:bg-purple-200 text-purple-900 text-[11px] font-black flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <button
                    type="button"
                    onClick={addCustomQuestion}
                    className="px-3 py-1.5 rounded-xl bg-blue-100 hover:bg-blue-200 text-blue-800 text-[11px] font-black flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Q
                  </button>
                </div>
              )}
            </div>

            {publishedDraftMsg && (
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-extrabold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{publishedDraftMsg}</span>
              </div>
            )}

            {generatedQuestions.length === 0 ? (
              <div className="p-10 text-center rounded-2xl bg-purple-50/50 border border-dashed border-purple-200 space-y-2">
                <Sparkles className="w-8 h-8 text-[#7C3AED] mx-auto opacity-60" />
                <p className="text-sm font-black text-[#1E1B4B]">No Draft Generated Yet</p>
                <p className="text-xs text-purple-700 max-w-md mx-auto">
                  Describe the topic, syllabus chapters, or skills you want students to practice and click <strong>Generate Draft</strong>.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-purple-700 mb-1">Draft Title (Editable)</label>
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs font-black text-[#1E1B4B]"
                  />
                </div>

                <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {generatedQuestions.map((q, idx) => (
                    <div key={q.id} className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md bg-purple-100 text-[#7C3AED] font-black text-[10px]">
                            Q{idx + 1}
                          </span>
                          <span className="text-[10px] font-bold text-slate-500">{q.section}</span>
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-black">
                            {q.marks} Marks
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeQuestion(q.id)}
                          className="p-1 text-rose-400 hover:text-rose-600 cursor-pointer"
                          title="Remove question"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={q.type === 'MCQ' ? 4 : 2}
                        value={q.question}
                        onChange={(e) => updateQuestionText(q.id, e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-purple-50/30 border border-purple-100 text-[#1E1B4B] font-medium focus:outline-none focus:border-[#7C3AED]"
                      />
                      <p className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg">
                        💡 {q.hint}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-purple-500" />
                    Review & edit questions before publishing to students.
                  </span>
                  <button
                    type="button"
                    onClick={handlePublishDraftToStudents}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white font-black text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publish {draftType === 'test' ? 'Test' : 'Homework'} Draft to Students</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};
