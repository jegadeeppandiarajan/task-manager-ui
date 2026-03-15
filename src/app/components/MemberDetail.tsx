import { useParams, Link } from 'react-router';
import { ArrowLeft, Mail, Briefcase, Clock, Calendar } from 'lucide-react';
import { teamMembers, getMemberAttendanceHistory } from '../data/mockData';
import { StatusBadge } from './StatusBadge';
import { Button } from './Button';

export function MemberDetail() {
  const { id } = useParams<{ id: string }>();
  const member = teamMembers.find(m => m.id === id);
  const attendanceRecords = getMemberAttendanceHistory(id || '');

  if (!member) {
    return (
      <div className="p-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-[22px] font-bold mb-4" style={{ color: '#374151' }}>
            Member not found
          </h1>
          <Link to="/team" className="text-[#1D9E75] hover:underline">
            ← Back to Team Members
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const presentDays = attendanceRecords.filter(r => r.status !== 'absent').length;
  const absentDays = attendanceRecords.filter(r => r.status === 'absent').length;
  const totalHours = attendanceRecords.reduce((sum, r) => sum + (r.hoursWorked || 0), 0);
  const avgHours = presentDays > 0 ? (totalHours / presentDays).toFixed(1) : '0';

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <Link 
          to="/team" 
          className="inline-flex items-center gap-2 text-sm mb-6 hover:underline"
          style={{ color: '#1D9E75' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Team Members
        </Link>

        {/* Member Header */}
        <div
          className="bg-[#F8F9FA] p-8 border mb-6"
          style={{ 
            borderColor: '#E5E7EB', 
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          }}
        >
          <div className="flex items-start gap-6">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white text-xl font-bold"
              style={{ backgroundColor: member.avatarColor }}
            >
              {member.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-[22px] font-bold mb-2" style={{ color: '#374151' }}>
                    {member.name}
                  </h1>
                  <div className="flex items-center gap-4 text-sm mb-4" style={{ color: '#6B7280' }}>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      {member.role}
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {member.email}
                    </div>
                  </div>
                </div>
                <StatusBadge 
                  status={member.status === 'checked-in' ? 'checked-in' : member.status === 'absent' ? 'absent' : 'checked-out'} 
                />
              </div>

              {member.status === 'checked-in' && (
                <div className="flex gap-3">
                  <Button variant="danger">Check Out</Button>
                  <Button variant="secondary">Edit Details</Button>
                </div>
              )}

              {member.status === 'absent' && (
                <div className="flex gap-3">
                  <Button>Mark as Present</Button>
                  <Button variant="secondary">Edit Details</Button>
                </div>
              )}

              {member.status === 'checked-out' && (
                <div className="flex gap-3">
                  <Button variant="secondary">Edit Details</Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Today's Activity */}
        {(member.checkInTime || member.checkOutTime) && (
          <div
            className="bg-[#F8F9FA] p-6 border mb-6"
            style={{ 
              borderColor: '#E5E7EB', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <h2 className="text-[18px] font-medium mb-4" style={{ color: '#374151' }}>
              Today's Activity
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {member.checkInTime && (
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border" style={{ borderColor: '#E5E7EB' }}>
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: '#D1FAE5' }}
                  >
                    <Clock className="w-5 h-5" style={{ color: '#065F46' }} />
                  </div>
                  <div>
                    <div className="text-xs mb-1" style={{ color: '#6B7280' }}>
                      Check-in Time
                    </div>
                    <div className="font-medium" style={{ color: '#374151' }}>
                      {member.checkInTime}
                    </div>
                  </div>
                </div>
              )}
              
              {member.checkOutTime && (
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border" style={{ borderColor: '#E5E7EB' }}>
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: '#F3F4F6' }}
                  >
                    <Clock className="w-5 h-5" style={{ color: '#374151' }} />
                  </div>
                  <div>
                    <div className="text-xs mb-1" style={{ color: '#6B7280' }}>
                      Check-out Time
                    </div>
                    <div className="font-medium" style={{ color: '#374151' }}>
                      {member.checkOutTime}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div
            className="bg-[#F8F9FA] p-6 border"
            style={{ 
              borderColor: '#E5E7EB', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <div className="text-sm mb-2" style={{ color: '#6B7280' }}>
              Total Days
            </div>
            <div className="text-[24px] font-bold" style={{ color: '#374151' }}>
              {attendanceRecords.length}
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
            <div className="text-sm mb-2" style={{ color: '#6B7280' }}>
              Present Days
            </div>
            <div className="text-[24px] font-bold" style={{ color: '#1D9E75' }}>
              {presentDays}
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
            <div className="text-sm mb-2" style={{ color: '#6B7280' }}>
              Absent Days
            </div>
            <div className="text-[24px] font-bold" style={{ color: '#E24B4A' }}>
              {absentDays}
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
            <div className="text-sm mb-2" style={{ color: '#6B7280' }}>
              Avg Hours/Day
            </div>
            <div className="text-[24px] font-bold" style={{ color: '#378ADD' }}>
              {avgHours}h
            </div>
          </div>
        </div>

        {/* Attendance History */}
        <div
          className="bg-[#F8F9FA] border overflow-hidden"
          style={{ 
            borderColor: '#E5E7EB', 
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          }}
        >
          <div className="p-6 border-b bg-white" style={{ borderColor: '#E5E7EB' }}>
            <h2 className="text-[18px] font-medium" style={{ color: '#374151' }}>
              Attendance History
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-white border-b" style={{ borderColor: '#E5E7EB' }}>
                  <th className="px-6 py-4 text-left text-xs font-medium" style={{ color: '#6B7280' }}>
                    DATE
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium" style={{ color: '#6B7280' }}>
                    CHECK-IN
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium" style={{ color: '#6B7280' }}>
                    CHECK-OUT
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium" style={{ color: '#6B7280' }}>
                    HOURS
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium" style={{ color: '#6B7280' }}>
                    STATUS
                  </th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.map((record) => (
                  <tr 
                    key={record.id}
                    className="border-b hover:bg-white transition-colors"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" style={{ color: '#6B7280' }} />
                        <span className="text-sm" style={{ color: '#374151' }}>
                          {formatDate(record.date)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#374151' }}>
                      {record.checkInTime}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#374151' }}>
                      {record.checkOutTime || '-'}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#374151' }}>
                      {record.hoursWorked ? `${record.hoursWorked}h` : '-'}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={record.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
