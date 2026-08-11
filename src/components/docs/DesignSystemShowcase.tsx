import React, { useState } from 'react';
import {
  Button,
  Input,
  Select,
  Dialog,
  Drawer,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge,
  Avatar,
  Dropdown,
  Breadcrumb,
  Tabs,
  Spinner,
  Skeleton,
  EmptyState,
} from '../ui';
import { showToast } from '../ui/toast';
import {
  Palette,
  Layers,
  Sparkles,
  QrCode,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Bell,
  MoreVertical,
  Search,
} from 'lucide-react';

export const DesignSystemShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState('components');
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [demoTab, setDemoTab] = useState('tab1');
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="space-y-8 font-sans">
      {/* Design System Header Banner */}
      <div className="rounded-3xl bg-linear-to-r from-blue-600 via-blue-700 to-indigo-800 p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-xs mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-200" />
            <span>SUAMS Design System v1.0.0</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight mb-2">
            Smart University SaaS Component Library
          </h2>
          <p className="text-blue-100 text-sm leading-relaxed">
            Standardized design tokens, typography scale, accessibility-ready Tailwind components,
            and interactive UI patterns adhering strictly to the SUAMS FYP specification.
          </p>
        </div>
      </div>

      {/* Top Tab Bar */}
      <Tabs
        tabs={[
          { id: 'components', label: 'Reusable Components', icon: <Layers className="w-4 h-4" /> },
          { id: 'tokens', label: 'Colors & Typography', icon: <Palette className="w-4 h-4" /> },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
        variant="pills"
      />

      {activeTab === 'tokens' && (
        <div className="space-y-8 animate-in fade-in">
          {/* Color Palette Grid */}
          <Card>
            <CardHeader>
              <CardTitle>Core Color Palette</CardTitle>
              <CardDescription>
                Specified design token hex codes for SUAMS brand identity and system feedback states.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Primary */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <div className="h-20 rounded-lg bg-[#2563EB] flex items-end p-2 text-white font-bold text-xs shadow-xs">
                  #2563EB
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Primary Blue</h4>
                  <p className="text-xs text-slate-500">Main brand color, active controls, buttons</p>
                </div>
              </div>

              {/* Success */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <div className="h-20 rounded-lg bg-[#16A34A] flex items-end p-2 text-white font-bold text-xs shadow-xs">
                  #16A34A
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Success Green</h4>
                  <p className="text-xs text-slate-500">Attendance present, verified QR scans</p>
                </div>
              </div>

              {/* Danger */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <div className="h-20 rounded-lg bg-[#DC2626] flex items-end p-2 text-white font-bold text-xs shadow-xs">
                  #DC2626
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Danger Red</h4>
                  <p className="text-xs text-slate-500">Low attendance alerts, absent status</p>
                </div>
              </div>

              {/* Warning */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <div className="h-20 rounded-lg bg-[#F59E0B] flex items-end p-2 text-slate-950 font-bold text-xs shadow-xs">
                  #F59E0B
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Warning Amber</h4>
                  <p className="text-xs text-slate-500">Late attendance, threshold warnings</p>
                </div>
              </div>

              {/* Background */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <div className="h-20 rounded-lg bg-[#F8FAFC] dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 flex items-end p-2 text-slate-900 dark:text-slate-100 font-bold text-xs shadow-xs">
                  #F8FAFC / Dark
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Canvas Surface</h4>
                  <p className="text-xs text-slate-500">App background canvas in light & dark mode</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Typography Scale */}
          <Card>
            <CardHeader>
              <CardTitle>Typography Scale (Inter Font)</CardTitle>
              <CardDescription>
                Geometric sans-serif typeface hierarchy tuned for high contrast university dashboards.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
              <div className="pt-2">
                <span className="text-xs text-slate-400 font-mono">32px / 2.0rem — Display Title</span>
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                  Smart University Attendance System
                </h1>
              </div>
              <div className="pt-4">
                <span className="text-xs text-slate-400 font-mono">24px / 1.5rem — Heading 1</span>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Department Statistics & Active QR Sessions
                </h2>
              </div>
              <div className="pt-4">
                <span className="text-xs text-slate-400 font-mono">18px / 1.125rem — Heading 2</span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Student Enrollment & Manual Override Log
                </h3>
              </div>
              <div className="pt-4">
                <span className="text-xs text-slate-400 font-mono">14px / 0.875rem — Body Text</span>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  SUAMS enforces multi-factor security including HMAC-SHA256 signed dynamic QR codes,
                  GPS geo-fencing, and real-time offline queue synchronization for reliable attendance logging.
                </p>
              </div>
              <div className="pt-4">
                <span className="text-xs text-slate-400 font-mono">12px / 0.75rem — Caption / Label</span>
                <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
                  System Audit Timestamp: 2026-07-23 19:23:15 PST
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'components' && (
        <div className="space-y-8 animate-in fade-in">
          {/* Breadcrumbs Preview */}
          <Card>
            <CardHeader>
              <CardTitle>1. Breadcrumbs</CardTitle>
              <CardDescription>Navigational trail showing current location context.</CardDescription>
            </CardHeader>
            <CardContent>
              <Breadcrumb
                items={[
                  { label: 'Admin Panel' },
                  { label: 'Departments' },
                  { label: 'Computer Science', icon: <QrCode className="w-3.5 h-3.5" /> },
                ]}
              />
            </CardContent>
          </Card>

          {/* Buttons Section */}
          <Card>
            <CardHeader>
              <CardTitle>2. Buttons & Variants</CardTitle>
              <CardDescription>
                Interactive button components with states, colors, loading indicators, and icons.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-3 items-center">
                <Button variant="primary">Primary (#2563EB)</Button>
                <Button variant="success" leftIcon={<CheckCircle2 className="w-4 h-4" />}>
                  Success (#16A34A)
                </Button>

                <Button variant="warning" leftIcon={<AlertTriangle className="w-4 h-4" />}>
                  Warning (#F59E0B)
                </Button>
                <Button variant="destructive" leftIcon={<XCircle className="w-4 h-4" />}>
                  Danger (#DC2626)
                </Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link Button</Button>
              </div>

              <div className="flex flex-wrap gap-3 items-center pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-400 mr-2">Sizes:</span>
                <Button size="sm" variant="primary">
                  Small
                </Button>
                <Button size="default" variant="primary">
                  Default
                </Button>
                <Button size="lg" variant="primary">
                  Large Button
                </Button>
                <Button size="icon" variant="outline">
                  <Bell className="w-4 h-4" />
                </Button>
                <Button variant="primary" isLoading>
                  Syncing Session
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Input & Select Controls */}
          <Card>
            <CardHeader>
              <CardTitle>3. Inputs & Select Controls</CardTitle>
              <CardDescription>
                Form controls with labels, icons, helper text, and validation states.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Student Email"
                placeholder="student@university.edu.pk"
                leftIcon={<Search className="w-4 h-4" />}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                helperText="Enter valid university email credentials"
              />

              <Input
                label="Roll Number (Error State)"
                placeholder="CS-2024-101"
                error="Invalid roll number format for Computer Science department"
              />

              <Select
                label="Select Department"
                options={[
                  { value: 'cs', label: 'Department of Computer Science' },
                  { value: 'ee', label: 'Department of Electrical Engineering' },
                  { value: 'se', label: 'Department of Software Engineering' },
                ]}
                helperText="Select primary academic department"
              />

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Sub-Tab Navigation Demo
                </label>
                <Tabs
                  tabs={[
                    { id: 'tab1', label: 'Active Sessions' },
                    { id: 'tab2', label: 'Attendance Logs' },
                    { id: 'tab3', label: 'Alerts', badge: '3' },
                  ]}
                  activeTab={demoTab}
                  onChange={setDemoTab}
                  variant="pills"
                />
              </div>
            </CardContent>
          </Card>

          {/* Badges & Avatars */}
          <Card>
            <CardHeader>
              <CardTitle>4. Badges & Avatars</CardTitle>
              <CardDescription>
                Status pill badges and user profile avatars with status indicators.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs font-semibold text-slate-400 mr-2">Badges:</span>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Present 88%</Badge>
                <Badge variant="warning">Warning 62%</Badge>
                <Badge variant="danger" className="font-bold">Critical Alert</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
              </div>

              <div className="flex flex-wrap gap-4 items-center pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-400 mr-2">Avatars:</span>
                <Avatar name="Dr. Fatima Khan" size="sm" status="online" />
                <Avatar name="Ahmad Raza" size="md" status="online" />
                <Avatar name="Hamza Iqbal" size="lg" status="away" />
                <Avatar name="Prof. Muhammad Ali" size="xl" status="busy" />
              </div>
            </CardContent>
          </Card>

          {/* Table Component */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>5. Data Table</CardTitle>
                <CardDescription>
                  Production-ready tabular layout with avatar badges, action dropdowns, and status tags.
                </CardDescription>
              </div>
              <Dropdown
                trigger={
                  <Button variant="outline" size="sm" rightIcon={<MoreVertical className="w-3.5 h-3.5" />}>
                    Table Actions
                  </Button>
                }
                items={[
                  { id: 'export', label: 'Export to CSV', onClick: () => showToast.info('CSV Export Initiated') },
                  { id: 'print', label: 'Print Attendance Sheet', onClick: () => showToast.info('Printing...') },
                ]}
              />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Roll #</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Attendance Rate</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">
                      <div className="flex items-center space-x-3">
                        <Avatar name="Ahmad Raza" size="sm" />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-slate-100">Ahmad Raza</div>
                          <div className="text-xs text-slate-500">ahmad@student.university.edu</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">CS-2024-101</TableCell>
                    <TableCell>Computer Networks</TableCell>
                    <TableCell className="font-bold text-emerald-600">88%</TableCell>
                    <TableCell>
                      <Badge variant="success">Satisfactory</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost" className="h-8 px-2">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="font-medium">
                      <div className="flex items-center space-x-3">
                        <Avatar name="Hamza Iqbal" size="sm" />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-slate-100">Hamza Iqbal</div>
                          <div className="text-xs text-slate-500">hamza@student.university.edu</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">CS-2024-102</TableCell>
                    <TableCell>Object Oriented Prog.</TableCell>
                    <TableCell className="font-bold text-red-600">58%</TableCell>
                    <TableCell>
                      <Badge variant="danger">Low Threshold</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost" className="h-8 px-2">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Modals, Drawers & Toasts */}
          <Card>
            <CardHeader>
              <CardTitle>6. Modals, Drawers & Toast Feedback</CardTitle>
              <CardDescription>
                Overlay dialogs, side slide-overs, and pop-up toast notifications using Sonner.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" onClick={() => setModalOpen(true)}>
                  Open Modal / Dialog
                </Button>
                <Button variant="outline" onClick={() => setDrawerOpen(true)}>
                  Open Side Drawer
                </Button>

                <Button
                  variant="success"
                  onClick={() => showToast.success('Attendance Recorded', 'Dynamic QR Token successfully verified.')}
                >
                  Success Toast
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => showToast.error('QR Expired', 'Token expired. Please scan fresh QR code.')}
                >
                  Error Toast
                </Button>

                <Button
                  variant="warning"
                  onClick={() => showToast.warning('Low Attendance Warning', 'Student attendance dropped below 75%.')}
                >
                  Warning Toast
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Skeleton Loaders & Spinners */}
          <Card>
            <CardHeader>
              <CardTitle>7. Loaders & Skeleton States</CardTitle>
              <CardDescription>
                Progressive loading indicators and structured skeleton placeholders.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-6">
                <Spinner size="sm" label="Small Spinner" />
                <Spinner size="md" label="Medium Spinner" />
                <Spinner size="lg" label="Large Spinner" />
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center space-x-3">
                  <Skeleton variant="circular" className="w-10 h-10 shrink-0" />
                  <div className="space-y-1 flex-1">
                    <Skeleton variant="text" className="h-4 w-1/3" />
                    <Skeleton variant="text" className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton variant="rectangular" className="h-16 w-full" />
              </div>
            </CardContent>
          </Card>

          {/* Empty State */}
          <Card>
            <CardHeader>
              <CardTitle>8. Empty State Component</CardTitle>
              <CardDescription>Visual placeholder for empty data lists or search results.</CardDescription>
            </CardHeader>
            <CardContent>
              <EmptyState
                title="No Active QR Sessions Found"
                description="There are currently no active attendance QR codes running in your department. Create a new session to get started."
                actionLabel="Create Session"
                onAction={() => showToast.info('Navigating to QR Generator')}
              />
            </CardContent>
          </Card>
        </div>
      )}

      {/* Demo Interactive Dialog */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Active QR Session Modal"
        description="This modal demonstrates the standard dialog layout with form controls and actions."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => { setModalOpen(false); showToast.success('Saved Changes'); }}>
              Confirm Session
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Input label="Session Topic" placeholder="Lecture 14 - Border Gateway Protocol" />
          <Select
            label="Duration"
            options={[
              { value: '10', label: '10 Minutes' },
              { value: '15', label: '15 Minutes' },
              { value: '30', label: '30 Minutes' },
            ]}
          />
        </div>
      </Dialog>

      {/* Demo Interactive Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Student Details Drawer"
        footer={
          <Button variant="primary" onClick={() => setDrawerOpen(false)}>
            Close Drawer
          </Button>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
            <Avatar name="Ahmad Raza" size="lg" status="online" />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-slate-100">Ahmad Raza</h4>
              <p className="text-xs text-slate-500">Roll #: CS-2024-101</p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p><strong>Department:</strong> Computer Science</p>
            <p><strong>Semester:</strong> 6th Semester</p>
            <p><strong>Overall Attendance:</strong> 88.5%</p>
          </div>
        </div>
      </Drawer>
    </div>
  );
};
