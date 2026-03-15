interface StatusBadgeProps {
  status: 'present' | 'absent' | 'checked-out' | 'checked-in';
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    'present': {
      bg: '#D1FAE5',
      text: '#065F46',
      label: 'Checked In',
    },
    'checked-in': {
      bg: '#DBEAFE',
      text: '#1E40AF',
      label: 'Checked In',
    },
    'absent': {
      bg: '#FEE2E2',
      text: '#991B1B',
      label: 'Absent',
    },
    'checked-out': {
      bg: '#F3F4F6',
      text: '#374151',
      label: 'Checked Out',
    },
  };

  const style = styles[status];

  return (
    <span
      className="inline-flex items-center px-3 py-1 text-xs font-medium"
      style={{
        backgroundColor: style.bg,
        color: style.text,
        borderRadius: '20px',
      }}
    >
      {style.label}
    </span>
  );
}
