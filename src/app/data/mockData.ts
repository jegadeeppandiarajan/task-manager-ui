export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  status: 'checked-in' | 'checked-out' | 'absent';
  checkInTime?: string;
  checkOutTime?: string;
  avatarColor: string;
}

export interface AttendanceRecord {
  id: string;
  memberId: string;
  memberName: string;
  date: string;
  checkInTime: string;
  checkOutTime?: string;
  status: 'present' | 'absent' | 'checked-out';
  hoursWorked?: number;
}

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Product Manager',
    email: 'sarah.j@company.com',
    status: 'checked-in',
    checkInTime: '09:15 AM',
    avatarColor: '#1D9E75',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Senior Developer',
    email: 'michael.c@company.com',
    status: 'checked-in',
    checkInTime: '08:45 AM',
    avatarColor: '#378ADD',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'UX Designer',
    email: 'emily.r@company.com',
    status: 'checked-out',
    checkInTime: '09:00 AM',
    checkOutTime: '05:30 PM',
    avatarColor: '#EF9F27',
  },
  {
    id: '4',
    name: 'James Wilson',
    role: 'DevOps Engineer',
    email: 'james.w@company.com',
    status: 'absent',
    avatarColor: '#E24B4A',
  },
  {
    id: '5',
    name: 'Lisa Anderson',
    role: 'Marketing Lead',
    email: 'lisa.a@company.com',
    status: 'checked-in',
    checkInTime: '09:30 AM',
    avatarColor: '#8B5CF6',
  },
  {
    id: '6',
    name: 'David Kim',
    role: 'Frontend Developer',
    email: 'david.k@company.com',
    status: 'checked-in',
    checkInTime: '08:30 AM',
    avatarColor: '#EC4899',
  },
  {
    id: '7',
    name: 'Rachel Green',
    role: 'QA Engineer',
    email: 'rachel.g@company.com',
    status: 'checked-out',
    checkInTime: '09:15 AM',
    checkOutTime: '06:00 PM',
    avatarColor: '#06B6D4',
  },
  {
    id: '8',
    name: 'Tom Martinez',
    role: 'Backend Developer',
    email: 'tom.m@company.com',
    status: 'checked-in',
    checkInTime: '09:00 AM',
    avatarColor: '#F59E0B',
  },
];

export const attendanceHistory: AttendanceRecord[] = [
  {
    id: 'a1',
    memberId: '1',
    memberName: 'Sarah Johnson',
    date: '2026-03-15',
    checkInTime: '09:15 AM',
    status: 'present',
  },
  {
    id: 'a2',
    memberId: '2',
    memberName: 'Michael Chen',
    date: '2026-03-15',
    checkInTime: '08:45 AM',
    status: 'present',
  },
  {
    id: 'a3',
    memberId: '3',
    memberName: 'Emily Rodriguez',
    date: '2026-03-15',
    checkInTime: '09:00 AM',
    checkOutTime: '05:30 PM',
    status: 'checked-out',
    hoursWorked: 8.5,
  },
  {
    id: 'a4',
    memberId: '4',
    memberName: 'James Wilson',
    date: '2026-03-15',
    checkInTime: '-',
    status: 'absent',
  },
  {
    id: 'a5',
    memberId: '5',
    memberName: 'Lisa Anderson',
    date: '2026-03-15',
    checkInTime: '09:30 AM',
    status: 'present',
  },
  {
    id: 'a6',
    memberId: '1',
    memberName: 'Sarah Johnson',
    date: '2026-03-14',
    checkInTime: '09:00 AM',
    checkOutTime: '05:45 PM',
    status: 'checked-out',
    hoursWorked: 8.75,
  },
  {
    id: 'a7',
    memberId: '2',
    memberName: 'Michael Chen',
    date: '2026-03-14',
    checkInTime: '08:30 AM',
    checkOutTime: '06:00 PM',
    status: 'checked-out',
    hoursWorked: 9.5,
  },
  {
    id: 'a8',
    memberId: '3',
    memberName: 'Emily Rodriguez',
    date: '2026-03-14',
    checkInTime: '09:15 AM',
    checkOutTime: '05:30 PM',
    status: 'checked-out',
    hoursWorked: 8.25,
  },
  {
    id: 'a9',
    memberId: '4',
    memberName: 'James Wilson',
    date: '2026-03-14',
    checkInTime: '09:00 AM',
    checkOutTime: '05:00 PM',
    status: 'checked-out',
    hoursWorked: 8,
  },
  {
    id: 'a10',
    memberId: '5',
    memberName: 'Lisa Anderson',
    date: '2026-03-14',
    checkInTime: '09:30 AM',
    checkOutTime: '06:15 PM',
    status: 'checked-out',
    hoursWorked: 8.75,
  },
  {
    id: 'a11',
    memberId: '6',
    memberName: 'David Kim',
    date: '2026-03-14',
    checkInTime: '08:45 AM',
    checkOutTime: '05:30 PM',
    status: 'checked-out',
    hoursWorked: 8.75,
  },
  {
    id: 'a12',
    memberId: '7',
    memberName: 'Rachel Green',
    date: '2026-03-14',
    checkInTime: '09:00 AM',
    checkOutTime: '05:45 PM',
    status: 'checked-out',
    hoursWorked: 8.75,
  },
  {
    id: 'a13',
    memberId: '8',
    memberName: 'Tom Martinez',
    date: '2026-03-14',
    checkInTime: '09:15 AM',
    checkOutTime: '06:00 PM',
    status: 'checked-out',
    hoursWorked: 8.75,
  },
];

export function getAttendanceStats() {
  const today = teamMembers;
  const present = today.filter(m => m.status === 'checked-in').length;
  const checkedOut = today.filter(m => m.status === 'checked-out').length;
  const absent = today.filter(m => m.status === 'absent').length;
  const total = today.length;
  
  return {
    present,
    checkedOut,
    absent,
    total,
    presentPercentage: Math.round((present / total) * 100),
  };
}

export function getMemberAttendanceHistory(memberId: string) {
  return attendanceHistory
    .filter(record => record.memberId === memberId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
