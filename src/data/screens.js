export const modules = [
  {
    id: 'auth',
    name: 'Authentication',
    shortName: 'Auth',
    description:
      'Secure entry into the Likers AMS workspace, including validation, lockout, and Admin two-factor states.',
    icon: 'shield',
  },
  {
    id: 'employee',
    name: 'Employee Workspace',
    shortName: 'Employee',
    description:
      'Daily self-service tools for tracking time, tasks, attendance, and assigned leave.',
    icon: 'user',
  },
  {
    id: 'attendance',
    name: 'Attendance Operations',
    shortName: 'Attendance',
    description:
      'Admin-side visibility into live attendance, review queues, reporting, and the audit trail.',
    icon: 'chart',
  },
  {
    id: 'scheduling',
    name: 'People & Scheduling',
    shortName: 'Scheduling',
    description:
      'Employee records, shifts, holidays, and leave assigned across the team.',
    icon: 'calendar',
  },
  {
    id: 'admin',
    name: 'Task & Administration',
    shortName: 'Administration',
    description:
      'Task coordination, weekly planning, and system-wide attendance policy settings.',
    icon: 'layers',
  },
  {
    id: 'system',
    name: 'System & Shared States',
    shortName: 'System',
    description:
      'Cross-product notification and dialog patterns used throughout the workspace.',
    icon: 'bell',
  },
];

export const screens = [
  {
    id: 'login',
    dir: 'a1_login',
    title: 'Sign in',
    navTitle: 'Sign in',
    module: 'auth',
    description:
      'A calm, privacy-first sign-in with validation, lockout, and Admin two-factor states.',
    longDescription:
      'The entry point to Likers AMS pairs a confident brand panel with a focused credential card. Inline error, account-lockout, and Admin 2FA states are designed in place, so security stays understandable rather than intimidating.',
    highlights: [
      'Default, invalid, locked, and Admin 2FA states',
      'Privacy-first messaging with IST context',
      'Password visibility and clear sign-in guidance',
    ],
    tags: ['Authentication', 'Security', 'Forms'],
    screenshot: 'screenshots/a1_login.png',
  },
  {
    id: 'employee-dashboard',
    dir: 'e1_employee_dashboard',
    title: 'Employee Dashboard',
    navTitle: 'Employee Dashboard',
    module: 'employee',
    description:
      "Today's running timer, weekly progress, active tasks, and end-of-day notes in one view.",
    longDescription:
      'A single daily home for remote employees. The dashboard balances a live working timer with weekly target progress, task timers, absence prompts, and an end-of-day note that feeds the team summary.',
    highlights: [
      'Live working timer with break controls',
      'Weekly hour progress and shortfall',
      'Task timers plus end-of-day note capture',
    ],
    tags: ['Employee', 'Dashboard', 'Time tracking'],
    screenshot: 'screenshots/e1_employee_dashboard.png',
  },
  {
    id: 'my-tasks',
    dir: 'e2_my_tasks',
    title: 'My Tasks',
    navTitle: 'My Tasks',
    module: 'employee',
    description:
      'Board and list views with one running timer, priority filters, and a task detail drawer.',
    longDescription:
      'Employees can move between a lightweight kanban and a dense table without losing context. A single running timer rule keeps time entries clean, while the detail drawer holds status, due date, description, and comments.',
    highlights: [
      'Kanban and table views of the same work',
      'One running task timer at a time',
      'Task detail with status, due date, and comments',
    ],
    tags: ['Tasks', 'Kanban', 'Time tracking'],
    screenshot: 'screenshots/e2_my_tasks.png',
  },
  {
    id: 'my-hours',
    dir: 'e3_my_hours',
    title: 'My Hours',
    navTitle: 'My Hours',
    module: 'employee',
    description:
      'A read-only weekly timesheet with daily targets, task allocation, and session detail.',
    longDescription:
      'A transparent weekly view of time. Worked hours, required hours, break time, and shortfall sit above daily and per-task breakdowns, with a read-only session table employees can trust.',
    highlights: [
      'Weekly worked versus required hours',
      'Time by task and daily session detail',
      'Present and half-day status labels',
    ],
    tags: ['Timesheet', 'Reporting', 'Employee'],
    screenshot: 'screenshots/e3_my_hours.png',
  },
  {
    id: 'my-attendance',
    dir: 'e4_my_attendance',
    title: 'My Attendance',
    navTitle: 'My Attendance',
    module: 'employee',
    description:
      'Monthly attendance calendar with a status legend, day detail, and absence explanation flow.',
    longDescription:
      'A month at a glance, with a legend that pairs every colour with an icon and label. Selecting a day reveals the shift, status, auto-marking reason, and the explanation flow that sends the record to Admin review.',
    highlights: [
      'Month calendar with six attendance statuses',
      'Selected-day shift and status detail',
      'Explanation flow with review outcome',
    ],
    tags: ['Attendance', 'Calendar', 'Employee'],
    screenshot: 'screenshots/e4_my_attendance.png',
  },
  {
    id: 'my-leave',
    dir: 'e5_my_leave',
    title: 'My Leave',
    navTitle: 'My Leave',
    module: 'employee',
    description:
      'Assigned leave timeline with monthly and yearly allowance summaries.',
    longDescription:
      'Leave is assigned by Admin, so the employee experience stays intentionally read-only. The screen makes the source, type, duration, and allowance impact of every leave entry easy to understand.',
    highlights: [
      'Read-only leave assignments',
      'Paid and unpaid leave types',
      'Monthly and yearly remaining balance',
    ],
    tags: ['Leave', 'Employee', 'Read-only'],
    screenshot: 'screenshots/e5_my_leave.png',
  },
  {
    id: 'admin-dashboard',
    dir: 'm1_admin_dashboard',
    title: 'Admin Dashboard',
    navTitle: 'Admin Dashboard',
    module: 'attendance',
    description:
      'Live team status, attendance KPIs, pending reviews, and daily report health at a glance.',
    longDescription:
      'The admin home compresses the operational day into one view: who is working, who is on leave, which records need review, and whether the daily email report was delivered. Every summary block routes to the detail behind it.',
    highlights: [
      'Live team status and clock-in detail',
      'Attendance summary and weekly hour progress',
      'Pending reviews and daily report delivery',
    ],
    tags: ['Admin', 'Dashboard', 'Operations'],
    screenshot: 'screenshots/m1_admin_dashboard.png',
  },
  {
    id: 'employees',
    dir: 'm2_employee_management',
    title: 'Employees',
    navTitle: 'Employees',
    module: 'scheduling',
    description:
      'Employee directory with schedules, account status, last login, and an add-employee flow.',
    longDescription:
      'A compact people directory built for operational scanning. Search, status, and department filters sit above a table that exposes schedule, account state, and last login, with an add-employee modal for onboarding.',
    highlights: [
      'Search and status filters',
      'Schedule and last-login visibility',
      'Add employee with temporary password',
    ],
    tags: ['People', 'Admin', 'Directory'],
    screenshot: 'screenshots/m2_employee_management.png',
  },
  {
    id: 'attendance-records',
    dir: 'm8_attendance_records_review_queue',
    title: 'Attendance Records & Review Queue',
    navTitle: 'Attendance Records',
    module: 'attendance',
    description:
      'Attendance ledger with filters, flagged records, and a review queue for corrections.',
    longDescription:
      'The operational source of truth for attendance. Records, filters, flag reasons, and required hours sit in one audit-friendly table, while the review queue handles auto-marked absences and auto-closed sessions with an explicit accept or reject path.',
    highlights: [
      'Filterable attendance ledger',
      'Flagged and auto-closed record review',
      'Edit and explanation workflow with audit context',
    ],
    tags: ['Attendance', 'Review queue', 'Admin'],
    screenshot: 'screenshots/m8_attendance_records_review_queue.png',
  },
  {
    id: 'leave-management',
    dir: 'm7_leave_management',
    title: 'Leave Management',
    navTitle: 'Leave Management',
    module: 'scheduling',
    description:
      'Team leave calendar, scheduled leave records, and monthly leave rules.',
    longDescription:
      'Leave is scheduled directly by Admin, not approved through a workflow. The screen brings the team calendar, leave records, leave types, and the monthly allowance rule into one place.',
    highlights: [
      'Team leave calendar with weekly offs',
      'Scheduled leave table and actions',
      'Leave types and monthly allowance rules',
    ],
    tags: ['Leave', 'Calendar', 'Admin'],
    screenshot: 'screenshots/m7_leave_management.png',
  },
  {
    id: 'schedules-shifts',
    dir: 'm5_schedules_shifts',
    title: 'Schedules & Shifts',
    navTitle: 'Schedules & Shifts',
    module: 'scheduling',
    description:
      'Fixed, flexible daily, and flexible weekly shift rules with employee assignments.',
    longDescription:
      'A clear model for three ways of working. Fixed shifts carry start, end, and grace periods; flexible daily and weekly schedules set required hours inside a window. Assignments apply from a future date and never rewrite past attendance.',
    highlights: [
      'Fixed, flexible daily, and flexible weekly models',
      'Grace periods, windows, and working days',
      'Future-dated assignments that protect history',
    ],
    tags: ['Schedules', 'Shifts', 'Admin'],
    screenshot: 'screenshots/m5_schedules_shifts.png',
  },
  {
    id: 'holiday-calendar',
    dir: 'm6_holiday_calendar',
    title: 'Holiday Calendar',
    navTitle: 'Holiday Calendar',
    module: 'scheduling',
    description:
      'Year and list views for company holidays with team-specific targeting.',
    longDescription:
      'A full-year holiday view that prevents holidays from being counted as absence. Month groups carry holiday names and dates, the list view provides detail, and Admin can add a holiday for everyone or a specific team.',
    highlights: [
      'Year calendar and list views',
      'Holiday name, date, and scope',
      'Add holiday for teams or all employees',
    ],
    tags: ['Holidays', 'Calendar', 'Admin'],
    screenshot: 'screenshots/m6_holiday_calendar.png',
  },
  {
    id: 'weekly-planner',
    dir: 'm4_weekly_task_planner',
    title: 'Weekly Planner',
    navTitle: 'Weekly Planner',
    module: 'admin',
    description:
      'Drag-and-drop weekly planning across the team, including off days and planned hours.',
    longDescription:
      'A week-wide planning surface that shows work allocation beside real availability. Drag chips to reassign or reschedule tasks, see weekly offs, and check planned task and hour summaries before committing the week.',
    highlights: [
      'Week grid with employee rows',
      'Drag chips to reassign or reschedule',
      'Planned task and hour summary',
    ],
    tags: ['Planning', 'Tasks', 'Admin'],
    screenshot: 'screenshots/m4_weekly_task_planner.png',
  },
  {
    id: 'tasks',
    dir: 'm3_task_management',
    title: 'Tasks',
    navTitle: 'Tasks',
    module: 'admin',
    description:
      'Admin task table with bulk selection, assignment, priority, and due-date controls.',
    longDescription:
      'A dense task operations table with project-level time summaries and bulk actions. Admins can reassign, change priority, or delete in context, then open the create-task modal for priorities, assignees, dates, and recurrence.',
    highlights: [
      'Bulk reassign, priority, and delete actions',
      'Time-by-project overview',
      'Create task with recurrence and assignees',
    ],
    tags: ['Tasks', 'Admin', 'Productivity'],
    screenshot: 'screenshots/m3_task_management.png',
  },
  {
    id: 'reports',
    dir: 'm9_reports',
    title: 'Reports',
    navTitle: 'Reports',
    module: 'attendance',
    description:
      'Daily, weekly, and monthly reporting with email preview and Excel/PDF exports.',
    longDescription:
      'Reports are designed as a deliverable, not just a chart. The screen previews the automated daily email, then layers weekly attendance, hours versus required time, and payroll-ready exports in one reporting workspace.',
    highlights: [
      'Daily automated email report preview',
      'Weekly attendance and hours comparison',
      'Payroll-ready CSV and PDF export',
    ],
    tags: ['Reports', 'Exports', 'Admin'],
    screenshot: 'screenshots/m9_reports.png',
  },
  {
    id: 'audit-log',
    dir: 'm10_audit_log',
    title: 'Audit Log',
    navTitle: 'Audit Log',
    module: 'attendance',
    description:
      'An immutable audit trail with old and new value diffs and reason tracking.',
    longDescription:
      'Accountability is part of the attendance workflow. The audit log records who changed what, for which employee, why, and exactly which values changed — with an explicit message that records cannot be edited or deleted.',
    highlights: [
      'Immutable record messaging',
      'Old value and new value diffs',
      'Actor, entity, and date filters',
    ],
    tags: ['Audit', 'Security', 'Admin'],
    screenshot: 'screenshots/m10_audit_log.png',
  },
  {
    id: 'settings',
    dir: 'm11_settings',
    title: 'Settings',
    navTitle: 'Settings',
    module: 'admin',
    description:
      'Attendance rules, auto-marking thresholds, security, email, and time-zone settings.',
    longDescription:
      'The policy layer of Likers AMS. Attendance rules define session behaviour and auto-close times, auto-marking rules classify the day, and security, email, and time-zone panels cover the rest of the system configuration.',
    highlights: [
      'Session start and auto-close rules',
      'Present, half-day, and absence thresholds',
      'Security, email, and time-zone settings',
    ],
    tags: ['Settings', 'Policy', 'Admin'],
    screenshot: 'screenshots/m11_settings.png',
  },
  {
    id: 'notifications',
    dir: 's1_notifications_drawer',
    title: 'Notifications Drawer',
    navTitle: 'Notifications',
    module: 'system',
    description:
      'A prioritised notification drawer spanning reviews, reports, leave, and task updates.',
    longDescription:
      'A concentrated activity surface for Admins. Notifications are grouped by read state and carry enough context to act, with a team status summary and daily report health anchored above the list.',
    highlights: [
      'All and unread notification views',
      'Read state and mark-all-as-read action',
      'Contextual categories across the workspace',
    ],
    tags: ['Notifications', 'Shared', 'Admin'],
    screenshot: 'screenshots/s1_notifications_drawer.png',
  },
  {
    id: 'system-dialogs',
    dir: 's2_system_dialogs',
    title: 'System Dialogs',
    navTitle: 'System Dialogs',
    module: 'system',
    description:
      'Shared modal states for timer check-ins, clock-out, auto-close, and account deactivation.',
    longDescription:
      'The shared confirmation language of Likers AMS. Four modal states cover gentle timer check-ins, end-of-day clock-out, auto-closed session explanations, and irreversible account deactivation — each with a clear primary action and an honest escape route.',
    highlights: [
      'Still-working check-in dialog',
      'Clock-out with end-of-day note',
      'Destructive action confirmation pattern',
    ],
    tags: ['Dialogs', 'Shared', 'System states'],
    screenshot: 'screenshots/s2_system_dialogs.png',
  },
];

export const getModule = (id) => modules.find((module) => module.id === id);

export const getScreen = (id) => screens.find((screen) => screen.id === id);

export const screensByModule = (moduleId) =>
  screens.filter((screen) => screen.module === moduleId);

export const screenIndex = (id) => screens.findIndex((screen) => screen.id === id);

export const adjacentScreens = (id) => {
  const index = screenIndex(id);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: screens[(index - 1 + screens.length) % screens.length],
    next: screens[(index + 1) % screens.length],
  };
};

export const featuredScreenIds = [
  'employee-dashboard',
  'admin-dashboard',
  'attendance-records',
  'weekly-planner',
  'reports',
  'system-dialogs',
];

export const showcaseStats = {
  screens: screens.length,
  modules: modules.length,
  plannedScreens: 20,
  missingExports: 1,
};
