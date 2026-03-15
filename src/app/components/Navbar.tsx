import { Link, useLocation } from 'react-router';
import { Users, LayoutDashboard, History } from 'lucide-react';

export function Navbar() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="h-16 bg-white border-b" style={{ borderColor: '#E5E7EB' }}>
      <div className="h-full px-8 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-[22px] font-bold" style={{ color: '#374151' }}>
            Team Attendance Tracker
          </h1>
          
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 h-10 rounded-lg transition-colors ${
                isActive('/') && !isActive('/team') && !isActive('/history')
                  ? 'bg-[#D1FAE5] text-[#065F46]'
                  : 'text-[#6B7280] hover:text-[#374151] hover:bg-[#F8F9FA]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            
            <Link
              to="/team"
              className={`flex items-center gap-2 px-4 h-10 rounded-lg transition-colors ${
                isActive('/team')
                  ? 'bg-[#D1FAE5] text-[#065F46]'
                  : 'text-[#6B7280] hover:text-[#374151] hover:bg-[#F8F9FA]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">Team Members</span>
            </Link>
            
            <Link
              to="/history"
              className={`flex items-center gap-2 px-4 h-10 rounded-lg transition-colors ${
                isActive('/history')
                  ? 'bg-[#D1FAE5] text-[#065F46]'
                  : 'text-[#6B7280] hover:text-[#374151] hover:bg-[#F8F9FA]'
              }`}
            >
              <History className="w-4 h-4" />
              <span className="text-sm font-medium">History</span>
            </Link>
          </div>
        </div>
        
        <div className="text-sm" style={{ color: '#6B7280' }}>
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>
    </nav>
  );
}
