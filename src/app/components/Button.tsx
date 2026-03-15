import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Button({ 
  children, 
  variant = 'primary', 
  disabled = false, 
  onClick,
  className = '',
}: ButtonProps) {
  const baseStyles = 'h-10 px-4 rounded-lg text-sm font-medium transition-colors';
  
  const variantStyles = {
    primary: disabled
      ? 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
      : 'bg-[#1D9E75] text-white hover:bg-[#178968]',
    secondary: disabled
      ? 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
      : 'bg-white border border-[#D1D5DB] text-[#374151] hover:bg-[#F8F9FA]',
    danger: disabled
      ? 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
      : 'bg-[#E24B4A] text-white hover:bg-[#D43D3C]',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
