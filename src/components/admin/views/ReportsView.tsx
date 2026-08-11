import React, { useState } from 'react';
import {
  FileBarChart,
  Download,
  Printer,
  Calendar,
  Building2,
  BookOpen,
  Users,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Filter,
  Search,
  FileSpreadsheet,
  FileText,
  Clock,
  ChevronRight,
  Sparkles,
  PieChart as PieIcon,
  BarChart2,
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  ShieldAlert
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { showToast } from '../../ui/toast';
import { useAuth } from '../../../context/AuthContext';

// --- MOCK DATA FOR REPORTS & CHARTS ---

// Monthly trend data
const MONTHLY_TREND_DATA = [
  { day: 'Jul 01', presentRate: 88, totalScans: 1420, absentRate: 12 },
  { day: 'Jul 05', presentRate: 91, totalScans: 1580, absentRate: 9 },
  { day: 'Jul 10', presentRate: 85, totalScans: 1390, absentRate: 15 },
  { day: 'Jul 15', presentRate: 89, totalScans: 1480, absentRate: 11 },
  { day: 'Jul 20', presentRate: 94, totalScans: 1620, absentRate: 6 },
  { day: 'Jul 23', presentRate: 92, totalScans: 1550, absentRate: 8 },
];

// Department comparison data
const DEPARTMENT_DATA = [
  { name: 'Computer Science', rate: 91.5, totalStudents: 450, defaulters: 12, fill: '#3b82f6' },
  { name: 'Software Eng.', rate: 88.2, totalStudents: 380, defaulters: 18, fill: '#6366f1' },
  { name: 'Electrical Eng.', rate: 82.4, totalStudents: 290, defaulters: 24, fill: '#8b5cf6' },
  { name: 'Business Admin', rate: 79.1, totalStudents: 310, defaulters: 31, fill: '#ec4899' },
  { name: 'Cyber Security', rate: 93.8, totalStudents: 220, defaulters: 5, fill: '#10b981' },
];

// Overall Attendance Pie Breakdown
const PIE_ATTENDANCE_DATA = [
  { name: 'Present (QR Verified)', value: 72, color: '#10b981' },
  { name: 'Late Check-in', value: 14, color: '#f59e0b' },
  { name: 'Absent (Unexcused)', value: 10, color: '#ef4444' },
  { name: 'Approved Leave', value: 4, color: '#3b82f6' },
];

// Course level attendance data
const COURSE_REPORT_DATA = [
  {
    code: 'CS301',
    title: 'Data Structures & Algorithms',
    dept: 'Computer Science',
    teacher: 'Dr. Fatima Khan',
    sessions: 28,
    enrolled: 120,
    avgAttendance: 91.2,
    defaulters: 4,
    status: 'Optimal',
  },
  {
    code: 'CS402',
    title: 'Artificial Intelligence & ML',
    dept: 'Computer Science',
    teacher: 'Dr. Fatima Khan',
    sessions: 24,
    enrolled: 95,
    avgAttendance: 89.4,
    defaulters: 3,
    status: 'Optimal',
  },
  {
    code: 'SE201',
    title: 'Software Architecture',
    dept: 'Software Eng.',
    teacher: 'Engr. Sarah Ahmed',
    sessions: 26,
    enrolled: 110,
    avgAttendance: 78.5,
    defaulters: 14,
    status: 'Warning',
  },
  {
    code: 'EE101',
    title: 'Basic Electrical Circuits',
    dept: 'Electrical Eng.',
    teacher: 'Prof. Usman Ghani',
    sessions: 22,
    enrolled: 85,
    avgAttendance: 71.0,
    defaulters: 22,
    status: 'Critical',
  },
  {
    code: 'CY305',
    title: 'Network Security & Cryptography',
    dept: 'Cyber Security',
    teacher: 'Dr. Zeeshan Ali',
    sessions: 30,
    enrolled: 75,
    avgAttendance: 94.8,
    defaulters: 1,
    status: 'Optimal',
  },
];

// Student defaulter/detail report data
const STUDENT_REPORT_DATA = [
  {
    id: 'st-1',
    name: 'Hamza Iqbal',
    rollNumber: 'CS-2021-145',
    dept: 'Computer Science',
    section: 'BSCS-6A',
    attended: 36,
    total: 40,
    percentage: 90.0,
    eligibility: 'Eligible',
    warningSent: false,
  },
  {
    id: 'st-2',
    name: 'Ahmad Raza',
    rollNumber: 'FA21-BSE-089',
    dept: 'Software Eng.',
    section: 'BSSE-4A',
    attended: 34,
    total: 40,
    percentage: 85.0,
    eligibility: 'Eligible',
    warningSent: false,
  },
  {
    id: 'st-3',
    name: 'Usman Ali',
    rollNumber: 'CS-2021-112',
    dept: 'Computer Science',
    section: 'BSCS-6A',
    attended: 27,
    total: 40,
    percentage: 67.5,
    eligibility: 'Ineligible (<75%)',
    warningSent: true,
  },
  {
    id: 'st-4',
    name: 'Bilal Hassan',
    rollNumber: 'CS-2021-078',
    dept: 'Computer Science',
    section: 'BSCS-6A',
    attended: 29,
    total: 40,
    percentage: 72.5,
    eligibility: 'Borderline Warning',
    warningSent: true,
  },
  {
    id: 'st-5',
    name: 'Ali Akbar',
    rollNumber: 'EE-2022-012',
    dept: 'Electrical Eng.',
    section: 'BSEE-2B',
    attended: 24,
    total: 40,
    percentage: 60.0,
    eligibility: 'Ineligible (<75%)',
    warningSent: true,
  },
  {
    id: 'st-6',
    name: 'Zainab Fatima',
    rollNumber: 'CS-2021-201',
    dept: 'Cyber Security',
    section: 'BSCY-4A',
    attended: 39,
    total: 40,
    percentage: 97.5,
    eligibility: 'Eligible',
    warningSent: false,
  },
];

export const ReportsView: React.FC = () => {
  const { user: currentUser, role } = useAuth();
  const isDeptAdmin = role === 'dept_admin';
  const userDept = isDeptAdmin ? (currentUser?.departmentName || 'Computer Science') : null;

  const [activeTab, setActiveTab] = useState<'monthly' | 'department' | 'course' | 'student'>('monthly');
  const [selectedMonth, setSelectedMonth] = useState('July 2026');
  const [selectedDept, setSelectedDept] = useState(userDept || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [eligibilityFilter, setEligibilityFilter] = useState('All');

  // Export handlers
  const handleExportCSV = () => {
    showToast.success('Export Started', `Downloading ${activeTab.toUpperCase()} report in CSV format...`);
  };

  const handleExportPDF = () => {
    showToast.success('PDF Generating', `Official ${activeTab.toUpperCase()} PDF statement generated.`);
  };

  const handleExportExcel = () => {
    showToast.success('Excel Generated', `XLSX sheet prepared for ${activeTab.toUpperCase()} report.`);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendWarning = (studentName: string) => {
    showToast.info('Warning Dispatched', `Official short attendance email notice sent to ${studentName}.`);
  };

  // Scoped datasets
  const activeDepartmentData = isDeptAdmin && userDept
    ? DEPARTMENT_DATA.filter((d) => d.name.toLowerCase().includes(userDept.toLowerCase()) || userDept.toLowerCase().includes(d.name.toLowerCase()))
    : DEPARTMENT_DATA;

  const activeCourseData = isDeptAdmin && userDept
    ? COURSE_REPORT_DATA.filter((c) => c.dept.toLowerCase().includes(userDept.toLowerCase()) || userDept.toLowerCase().includes(c.dept.toLowerCase()))
    : COURSE_REPORT_DATA;

  const baseStudentData = isDeptAdmin && userDept
    ? STUDENT_REPORT_DATA.filter((st) => st.dept.toLowerCase().includes(userDept.toLowerCase()) || userDept.toLowerCase().includes(st.dept.toLowerCase()))
    : STUDENT_REPORT_DATA;

  // Filtered students for Student Report
  const filteredStudents = baseStudentData.filter((st) => {
    const matchesSearch =
      st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.dept.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = (isDeptAdmin ? true : selectedDept === 'All' || st.dept === selectedDept);
    const matchesEligibility =
      eligibilityFilter === 'All' ||
      (eligibilityFilter === 'Defaulters' && st.percentage < 75) ||
      (eligibilityFilter === 'Eligible' && st.percentage >= 75);

    return matchesSearch && matchesDept && matchesEligibility;
  });

  return (
    <div className="space-y-6">
      {/* Top Header Bar with Export Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-extrabold uppercase rounded-full">
              HEC Compliance Standard
            </span>
            <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-extrabold uppercase rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Audit Ready
            </span>
            {isDeptAdmin && (
              <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 text-[10px] font-extrabold uppercase rounded-full">
                Department Scope: {userDept}
              </span>
            )}
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-2 flex items-center gap-2.5">
            <FileBarChart className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>Attendance Reports & Analytics Hub</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isDeptAdmin
              ? `Viewing attendance analytics, eligibility ratios, and defaulter reports strictly for the ${userDept} Department.`
              : 'Comprehensive audit reports, course eligibility ratios, department benchmarks, and student defaulter analytics.'}
          </p>
        </div>

        {/* Global Export Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            <Download className="w-4 h-4 text-emerald-600" />
            <span>CSV</span>
          </button>

          <button
            onClick={handleExportExcel}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-blue-600" />
            <span>Excel</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Export PDF</span>
          </button>

          <button
            onClick={handlePrint}
            className="p-2 bg-slate-900 text-white dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 rounded-xl transition cursor-pointer"
            title="Print Official Statement"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Report Navigation Tabs */}
      <div className="bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl flex flex-wrap items-center gap-1">
        <button
          onClick={() => setActiveTab('monthly')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
            activeTab === 'monthly'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Monthly Report</span>
        </button>

        <button
          onClick={() => setActiveTab('department')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
            activeTab === 'department'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Department Report</span>
        </button>

        <button
          onClick={() => setActiveTab('course')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
            activeTab === 'course'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Course Report</span>
        </button>

        <button
          onClick={() => setActiveTab('student')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
            activeTab === 'student'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Student Report</span>
        </button>
      </div>

      {/* Global High-Level Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Overall Campus Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">88.4%</div>
          <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" /> +1.8% higher than last semester
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Total Enrolled Students</span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">1,650</div>
          <p className="text-[10px] text-slate-400">Across 5 Departments</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Short Attendance Defaulters</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400">87 Students</div>
          <p className="text-[10px] text-rose-600 dark:text-rose-400 font-bold">Below mandatory 75% cutoff</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Top Department</span>
            <Building2 className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">Cyber Security</div>
          <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold">93.8% Attendance Average</p>
        </div>
      </div>

      {/* ==================== TAB 1: MONTHLY REPORT ==================== */}
      {activeTab === 'monthly' && (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Select Month:</span>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-slate-100"
              >
                <option value="July 2026">July 2026 (Current)</option>
                <option value="June 2026">June 2026</option>
                <option value="May 2026">May 2026</option>
                <option value="April 2026">April 2026</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-4 h-4 text-blue-500" />
              <span>Data updated live in real time via SUAMS server</span>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Monthly Trend Area Chart */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                    Daily Attendance Trend ({selectedMonth})
                  </h3>
                  <p className="text-xs text-slate-400">Percentage of present students over the selected month</p>
                </div>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 rounded-xl text-xs font-extrabold">
                  Average: 89.8%
                </span>
              </div>

              <div className="h-72 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MONTHLY_TREND_DATA}>
                    <defs>
                      <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        color: '#fff',
                        borderRadius: '12px',
                        fontSize: '12px',
                        border: 'none',
                      }}
                    />
                    <Area type="monotone" dataKey="presentRate" name="Present Rate %" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorPresent)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Attendance Status Pie Chart */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                  Status Distribution
                </h3>
                <p className="text-xs text-slate-400">Ratio of QR scans, overrides & absences</p>
              </div>

              <div className="h-56 w-full relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={PIE_ATTENDANCE_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                      {PIE_ATTENDANCE_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        color: '#fff',
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-semibold pt-2 border-t border-slate-100 dark:border-slate-800">
                {PIE_ATTENDANCE_DATA.map((item) => (
                  <div key={item.name} className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-600 dark:text-slate-300 truncate">{item.name}: {item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Monthly Aggregated Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
                Monthly Lecture Execution & Attendance Log ({selectedMonth})
              </h3>
              <span className="text-xs text-slate-400 font-mono">156 Lectures Conducted</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-3.5">Week / Date</th>
                    <th className="p-3.5">Lectures Held</th>
                    <th className="p-3.5">Total Expected Scans</th>
                    <th className="p-3.5">QR Scans Logged</th>
                    <th className="p-3.5">Average %</th>
                    <th className="p-3.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-medium">
                  <tr>
                    <td className="p-3.5 font-bold">Week 1 (Jul 01 - Jul 07)</td>
                    <td className="p-3.5 font-mono">38 Classes</td>
                    <td className="p-3.5 font-mono">1,610</td>
                    <td className="p-3.5 font-mono text-emerald-600 font-bold">1,432</td>
                    <td className="p-3.5 font-extrabold text-emerald-600">88.9%</td>
                    <td className="p-3.5 text-right">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px] rounded-lg">
                        Normal Operation
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold">Week 2 (Jul 08 - Jul 14)</td>
                    <td className="p-3.5 font-mono">40 Classes</td>
                    <td className="p-3.5 font-mono">1,680</td>
                    <td className="p-3.5 font-mono text-emerald-600 font-bold">1,528</td>
                    <td className="p-3.5 font-extrabold text-emerald-600">90.9%</td>
                    <td className="p-3.5 text-right">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px] rounded-lg">
                        Optimal
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold">Week 3 (Jul 15 - Jul 21)</td>
                    <td className="p-3.5 font-mono">39 Classes</td>
                    <td className="p-3.5 font-mono">1,640</td>
                    <td className="p-3.5 font-mono text-emerald-600 font-bold">1,492</td>
                    <td className="p-3.5 font-extrabold text-emerald-600">91.0%</td>
                    <td className="p-3.5 text-right">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px] rounded-lg">
                        Optimal
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: DEPARTMENT REPORT ==================== */}
      {activeTab === 'department' && (
        <div className="space-y-6">
          {/* Department Comparison Chart */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                  Department Attendance Benchmarks Comparison
                </h3>
                <p className="text-xs text-slate-400">Comparing attendance performance percentages across all active university faculties</p>
              </div>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-3 py-1 rounded-xl">
                University Target: 85.0%
              </span>
            </div>

            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activeDepartmentData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      color: '#fff',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="rate" name="Attendance Rate %" radius={[8, 8, 0, 0]}>
                    {activeDepartmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department Breakdown Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
                Department Performance & Defaulter Audit
              </h3>
              <span className="text-xs text-slate-400 font-mono">{activeDepartmentData.length} Department(s) Audited</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-3.5">Department Name</th>
                    <th className="p-3.5">Enrolled Students</th>
                    <th className="p-3.5">Avg Attendance Rate</th>
                    <th className="p-3.5">Shortage Defaulters (&lt;75%)</th>
                    <th className="p-3.5">Compliance Level</th>
                    <th className="p-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-medium">
                  {activeDepartmentData.map((dept) => (
                    <tr key={dept.name} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition">
                      <td className="p-3.5 font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-blue-600" />
                        <span>{dept.name}</span>
                      </td>
                      <td className="p-3.5 font-mono">{dept.totalStudents} Students</td>
                      <td className="p-3.5 font-extrabold font-mono text-emerald-600">{dept.rate}%</td>
                      <td className="p-3.5 font-bold font-mono text-rose-600">{dept.defaulters} Students</td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${
                            dept.rate >= 90
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : dept.rate >= 80
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {dept.rate >= 90 ? 'Excellent' : dept.rate >= 80 ? 'Good' : 'Needs Attention'}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={handleExportPDF}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-bold transition cursor-pointer text-[11px]"
                        >
                          Download Statement
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: COURSE REPORT ==================== */}
      {activeTab === 'course' && (
        <div className="space-y-6">
          {/* Course Report Grid */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search course code or teacher..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="text-xs font-bold text-slate-500">
              Showing Active Course Attendance Analytics
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
                Subject & Course Level Attendance Register
              </h3>
              <span className="text-xs text-slate-400 font-mono">5 Active Courses</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-3.5">Course Code & Title</th>
                    <th className="p-3.5">Department</th>
                    <th className="p-3.5">Course Instructor</th>
                    <th className="p-3.5">Lectures Held</th>
                    <th className="p-3.5">Enrolled</th>
                    <th className="p-3.5">Avg Attendance %</th>
                    <th className="p-3.5">Shortages (&lt;75%)</th>
                    <th className="p-3.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-medium">
                  {activeCourseData.filter(
                    (c) =>
                      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      c.teacher.toLowerCase().includes(searchQuery.toLowerCase())
                  ).map((course) => (
                    <tr key={course.code} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition">
                      <td className="p-3.5">
                        <span className="font-extrabold text-blue-600 dark:text-blue-400 block">{course.code}</span>
                        <span className="font-bold text-slate-900 dark:text-slate-100">{course.title}</span>
                      </td>
                      <td className="p-3.5">{course.dept}</td>
                      <td className="p-3.5 font-bold text-slate-700 dark:text-slate-300">{course.teacher}</td>
                      <td className="p-3.5 font-mono">{course.sessions} Sessions</td>
                      <td className="p-3.5 font-mono">{course.enrolled} Students</td>
                      <td className="p-3.5 font-extrabold font-mono text-emerald-600">{course.avgAttendance}%</td>
                      <td className="p-3.5 font-bold font-mono text-rose-600">{course.defaulters}</td>
                      <td className="p-3.5 text-right">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${
                            course.status === 'Optimal'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : course.status === 'Warning'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          }`}
                        >
                          {course.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: STUDENT REPORT ==================== */}
      {activeTab === 'student' && (
        <div className="space-y-6">
          {/* Controls & Defaulter Filters */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search student or roll number..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {isDeptAdmin ? (
                <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-extrabold text-blue-600 dark:text-blue-400">
                  Dept: {userDept}
                </div>
              ) : (
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-slate-100"
                >
                  <option value="All">All Departments</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Software Eng.">Software Engineering</option>
                  <option value="Electrical Eng.">Electrical Engineering</option>
                  <option value="Cyber Security">Cyber Security</option>
                </select>
              )}

              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
                {['All', 'Eligible', 'Defaulters'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setEligibilityFilter(f)}
                    className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                      eligibilityFilter === f
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs font-bold'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => showToast.success('Notices Dispatched', 'Warning emails dispatched to all short-attendance students.')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>Dispatch Defaulter Notices</span>
            </button>
          </div>

          {/* Student Report Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
                Student Attendance & Exam Eligibility Audit Table ({filteredStudents.length} Records)
              </h3>
              <span className="text-xs text-rose-600 dark:text-rose-400 font-bold">
                75% Threshold Enforced
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-3.5">Student Name</th>
                    <th className="p-3.5">Roll Number</th>
                    <th className="p-3.5">Department / Section</th>
                    <th className="p-3.5">Attended / Total</th>
                    <th className="p-3.5">Attendance %</th>
                    <th className="p-3.5">Exam Status</th>
                    <th className="p-3.5 text-right">Quick Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-medium">
                  {filteredStudents.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition">
                      <td className="p-3.5 font-extrabold text-slate-900 dark:text-slate-100">{st.name}</td>
                      <td className="p-3.5 font-mono text-slate-500">{st.rollNumber}</td>
                      <td className="p-3.5">
                        <span className="block font-bold">{st.dept}</span>
                        <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono">{st.section}</span>
                      </td>
                      <td className="p-3.5 font-mono font-bold">
                        <span className="text-emerald-600">{st.attended}</span> / {st.total}
                      </td>
                      <td className="p-3.5 font-extrabold font-mono">
                        <span className={st.percentage >= 75 ? 'text-emerald-600' : 'text-rose-600'}>
                          {st.percentage}%
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${
                            st.percentage >= 75
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : st.percentage >= 70
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          }`}
                        >
                          {st.eligibility}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        {st.percentage < 75 ? (
                          <button
                            onClick={() => handleSendWarning(st.name)}
                            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 rounded-xl font-bold transition cursor-pointer text-[11px] inline-flex items-center gap-1"
                          >
                            <ShieldAlert className="w-3.5 h-3.5" />
                            Send Notice
                          </button>
                        ) : (
                          <button
                            onClick={() => showToast.info('Student Record', `Viewing full transcript for ${st.name}`)}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-bold transition cursor-pointer text-[11px]"
                          >
                            View Record
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
