import { useState } from 'react';
import { Calendar, Download } from 'lucide-react';
import { attendanceHistory } from '../data/mockData';
import { StatusBadge } from './StatusBadge';
import { Button } from './Button';

export function AttendanceHistory() {
  const [selectedDate, setSelectedDate] = useState('all');

  const uniqueDates = Array.from(new Set(attendanceHistory.map(r => r.date))).sort().reverse();

  const filteredRecords = selectedDate === 'all'
    ? attendanceHistory
    : attendanceHistory.filter(r => r.date === selectedDate);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-bold mb-2" style={{ color: '#374151' }}>
              Attendance History
            </h1>
            <p className="text-sm" style={{ color: '#6B7280' }}>
              View and export attendance records
            </p>
          </div>
          <Button variant="secondary">
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </div>
          </Button>
        </div>

        {/* Date Filter */}
        <div
          className="bg-[#F8F9FA] p-6 border mb-6"
          style={{ 
            borderColor: '#E5E7EB', 
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          }}
        >
          <div className="flex items-center gap-4">
            <Calendar className="w-5 h-5" style={{ color: '#6B7280' }} />
            <select
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="flex-1 h-10 px-4 bg-white border rounded-lg text-sm"
              style={{ 
                borderColor: '#D1D5DB',
                color: '#374151',
              }}
            >
              <option value="all">All Dates</option>
              {uniqueDates.map(date => (
                <option key={date} value={date}>
                  {formatDate(date)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Attendance Table */}
        <div
          className="bg-[#F8F9FA] border overflow-hidden"
          style={{ 
            borderColor: '#E5E7EB', 
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-white border-b" style={{ borderColor: '#E5E7EB' }}>
                  <th className="px-6 py-4 text-left text-xs font-medium" style={{ color: '#6B7280' }}>
                    DATE
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium" style={{ color: '#6B7280' }}>
                    TEAM MEMBER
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
                {filteredRecords.map((record) => (
                  <tr 
                    key={record.id}
                    className="border-b hover:bg-white transition-colors"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    <td className="px-6 py-4 text-sm" style={{ color: '#374151' }}>
                      {formatDate(record.date)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium" style={{ color: '#374151' }}>
                        {record.memberName}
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

          {filteredRecords.length === 0 && (
            <div className="p-12 text-center">
              <p style={{ color: '#6B7280' }}>
                No attendance records found for the selected date.
              </p>
            </div>
          )}
        </div>

        {/* Summary Stats */}
        {filteredRecords.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className="bg-[#F8F9FA] p-6 border"
              style={{ 
                borderColor: '#E5E7EB', 
                borderRadius: '12px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
              }}
            >
              <div className="text-sm mb-2" style={{ color: '#6B7280' }}>
                Total Records
              </div>
              <div className="text-[24px] font-bold" style={{ color: '#374151' }}>
                {filteredRecords.length}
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
                Present
              </div>
              <div className="text-[24px] font-bold" style={{ color: '#1D9E75' }}>
                {filteredRecords.filter(r => r.status !== 'absent').length}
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
                Absent
              </div>
              <div className="text-[24px] font-bold" style={{ color: '#E24B4A' }}>
                {filteredRecords.filter(r => r.status === 'absent').length}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
