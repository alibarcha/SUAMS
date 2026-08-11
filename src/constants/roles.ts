export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  DEPT_ADMIN: 'dept_admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
} as const;

export type RoleType = keyof typeof USER_ROLES;

export const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Super Admin',
  dept_admin: 'Department Admin',
  teacher: 'Faculty / Teacher',
  student: 'Student',
};
