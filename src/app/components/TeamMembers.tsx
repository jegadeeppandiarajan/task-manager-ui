import { useState } from 'react';
import { Link } from 'react-router';
import { Search, UserPlus } from 'lucide-react';
import { teamMembers } from '../data/mockData';
import { StatusBadge } from './StatusBadge';
import { Button } from './Button';

export function TeamMembers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'checked-in' | 'checked-out' | 'absent'>('all');

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || member.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-bold mb-2" style={{ color: '#374151' }}>
              Team Members
            </h1>
            <p className="text-sm" style={{ color: '#6B7280' }}>
              Manage your team and track their attendance
            </p>
          </div>
          <Button>
            <div className="flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Add Member
            </div>
          </Button>
        </div>

        {/* Filters */}
        <div
          className="bg-[#F8F9FA] p-6 border mb-6"
          style={{ 
            borderColor: '#E5E7EB', 
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          }}
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
                style={{ color: '#6B7280' }}
              />
              <input
                type="text"
                placeholder="Search by name, role, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 bg-white border rounded-lg text-sm"
                style={{ 
                  borderColor: '#D1D5DB',
                  color: '#374151',
                }}
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 h-10 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'all'
                    ? 'bg-[#1D9E75] text-white'
                    : 'bg-white border text-[#374151] hover:bg-[#F8F9FA]'
                }`}
                style={filterStatus !== 'all' ? { borderColor: '#D1D5DB' } : {}}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('checked-in')}
                className={`px-4 h-10 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'checked-in'
                    ? 'bg-[#1D9E75] text-white'
                    : 'bg-white border text-[#374151] hover:bg-[#F8F9FA]'
                }`}
                style={filterStatus !== 'checked-in' ? { borderColor: '#D1D5DB' } : {}}
              >
                Present
              </button>
              <button
                onClick={() => setFilterStatus('checked-out')}
                className={`px-4 h-10 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'checked-out'
                    ? 'bg-[#1D9E75] text-white'
                    : 'bg-white border text-[#374151] hover:bg-[#F8F9FA]'
                }`}
                style={filterStatus !== 'checked-out' ? { borderColor: '#D1D5DB' } : {}}
              >
                Checked Out
              </button>
              <button
                onClick={() => setFilterStatus('absent')}
                className={`px-4 h-10 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'absent'
                    ? 'bg-[#1D9E75] text-white'
                    : 'bg-white border text-[#374151] hover:bg-[#F8F9FA]'
                }`}
                style={filterStatus !== 'absent' ? { borderColor: '#D1D5DB' } : {}}
              >
                Absent
              </button>
            </div>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <Link
              key={member.id}
              to={`/member/${member.id}`}
              className="bg-[#F8F9FA] p-6 border rounded-xl hover:shadow-md transition-shadow"
              style={{ 
                borderColor: '#E5E7EB',
                boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
              }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-medium"
                  style={{ backgroundColor: member.avatarColor }}
                >
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium mb-1 truncate" style={{ color: '#374151' }}>
                    {member.name}
                  </h3>
                  <p className="text-xs mb-2 truncate" style={{ color: '#6B7280' }}>
                    {member.role}
                  </p>
                  <StatusBadge 
                    status={member.status === 'checked-in' ? 'checked-in' : member.status === 'absent' ? 'absent' : 'checked-out'} 
                  />
                </div>
              </div>
              
              <div className="pt-4 border-t space-y-2" style={{ borderColor: '#E5E7EB' }}>
                <div className="flex justify-between text-xs">
                  <span style={{ color: '#6B7280' }}>Email:</span>
                  <span className="truncate ml-2" style={{ color: '#374151' }}>{member.email}</span>
                </div>
                {member.checkInTime && (
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#6B7280' }}>Check-in:</span>
                    <span style={{ color: '#374151' }}>{member.checkInTime}</span>
                  </div>
                )}
                {member.checkOutTime && (
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#6B7280' }}>Check-out:</span>
                    <span style={{ color: '#374151' }}>{member.checkOutTime}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <div 
            className="bg-[#F8F9FA] p-12 border rounded-xl text-center"
            style={{ 
              borderColor: '#E5E7EB',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
          >
            <p style={{ color: '#6B7280' }}>
              No team members found matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
