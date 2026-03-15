import { Users, UserCheck, UserX, Clock } from 'lucide-react';
import { Link } from 'react-router';
import { teamMembers, getAttendanceStats } from '../data/mockData';
import { StatusBadge } from './StatusBadge';

export function Dashboard() {
  const stats = getAttendanceStats();
  const recentActivity = teamMembers
    .filter(m => m.status === 'checked-in')
    .sort((a, b) => (b.checkInTime || '').localeCompare(a.checkInTime || ''))
    .slice(0, 5);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-[22px] font-bold mb-2" style={{ color: '#374151' }}>
            Dashboard
          </h1>
          <p className="text-sm" style={{ color: '#6B7280' }}>
            Overview of today's attendance
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div
            className="bg-[#F8F9FA] p-6 border"
            style={{ 
              borderColor: '#E5E7EB', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#378ADD' }}
              >
                <Users className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-[28px] font-bold mb-1" style={{ color: '#374151' }}>
              {stats.total}
            </div>
            <div className="text-sm" style={{ color: '#6B7280' }}>
              Total Team Members
            </div>
          </div>

          <div
            className="bg-[#F8F9FA] p-6 border"
            style={{ 
              borderColor: '#E5E7EB', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#1D9E75' }}
              >
                <UserCheck className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-[28px] font-bold mb-1" style={{ color: '#374151' }}>
              {stats.present}
            </div>
            <div className="text-sm" style={{ color: '#6B7280' }}>
              Currently Present
            </div>
          </div>

          <div
            className="bg-[#F8F9FA] p-6 border"
            style={{ 
              borderColor: '#E5E7EB', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#E24B4A' }}
              >
                <UserX className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-[28px] font-bold mb-1" style={{ color: '#374151' }}>
              {stats.absent}
            </div>
            <div className="text-sm" style={{ color: '#6B7280' }}>
              Absent Today
            </div>
          </div>

          <div
            className="bg-[#F8F9FA] p-6 border"
            style={{ 
              borderColor: '#E5E7EB', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#EF9F27' }}
              >
                <Clock className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-[28px] font-bold mb-1" style={{ color: '#374151' }}>
              {stats.checkedOut}
            </div>
            <div className="text-sm" style={{ color: '#6B7280' }}>
              Checked Out
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div
            className="bg-[#F8F9FA] p-6 border"
            style={{ 
              borderColor: '#E5E7EB', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <h2 className="text-[18px] font-medium mb-4" style={{ color: '#374151' }}>
              Recent Check-ins
            </h2>
            <div className="space-y-3">
              {recentActivity.map((member) => (
                <Link
                  key={member.id}
                  to={`/member/${member.id}`}
                  className="flex items-center gap-3 p-3 bg-white rounded-lg border hover:shadow-sm transition-shadow"
                  style={{ borderColor: '#E5E7EB' }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium"
                    style={{ backgroundColor: member.avatarColor }}
                  >
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium" style={{ color: '#374151' }}>
                      {member.name}
                    </div>
                    <div className="text-xs" style={{ color: '#6B7280' }}>
                      {member.role}
                    </div>
                  </div>
                  <div className="text-xs" style={{ color: '#6B7280' }}>
                    {member.checkInTime}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Today's Summary */}
          <div
            className="bg-[#F8F9FA] p-6 border"
            style={{ 
              borderColor: '#E5E7EB', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <h2 className="text-[18px] font-medium mb-4" style={{ color: '#374151' }}>
              Team Status
            </h2>
            <div className="space-y-3">
              {teamMembers.slice(0, 5).map((member) => (
                <Link
                  key={member.id}
                  to={`/member/${member.id}`}
                  className="flex items-center gap-3 p-3 bg-white rounded-lg border hover:shadow-sm transition-shadow"
                  style={{ borderColor: '#E5E7EB' }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium"
                    style={{ backgroundColor: member.avatarColor }}
                  >
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium" style={{ color: '#374151' }}>
                      {member.name}
                    </div>
                    <div className="text-xs" style={{ color: '#6B7280' }}>
                      {member.role}
                    </div>
                  </div>
                  <StatusBadge 
                    status={member.status === 'checked-in' ? 'checked-in' : member.status === 'absent' ? 'absent' : 'checked-out'} 
                  />
                </Link>
              ))}
            </div>
            <Link
              to="/team"
              className="block mt-4 text-center text-sm font-medium hover:underline"
              style={{ color: '#1D9E75' }}
            >
              View All Team Members →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
