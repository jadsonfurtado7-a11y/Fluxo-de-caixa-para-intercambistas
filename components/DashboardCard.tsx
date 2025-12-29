
import React from 'react';

interface DashboardCardProps {
  label: string;
  value: number;
  variant: 'income' | 'expense' | 'balance' | 'status';
  isPositive?: boolean;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  label,
  value,
  variant,
  isPositive = true,
}) => {
  const formatValue = (val: number) => {
    if (variant === 'status') {
      return `${Math.round(val)}%`;
    }
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  const getBackgroundClass = () => {
    if (variant === 'status') {
      return isPositive ? 'bg-green-500' : 'bg-red-600';
    }
    return 'bg-black';
  };

  const getTextClass = () => {
    if (variant === 'status') return 'text-black font-black text-3xl';
    if (variant === 'income') return 'text-green-400 font-bold text-2xl';
    if (variant === 'expense') return 'text-red-500 font-bold text-2xl';
    if (variant === 'balance') return isPositive ? 'text-green-400 font-bold text-2xl' : 'text-red-500 font-bold text-2xl';
    return 'text-white font-bold text-2xl';
  };

  const getLabelClass = () => {
    if (variant === 'status') return 'text-black font-bold mb-1';
    if (variant === 'income') return 'text-green-400 font-bold mb-1';
    if (variant === 'expense') return 'text-red-500 font-bold mb-1';
    return 'text-white font-bold mb-1';
  };

  return (
    <div className={`flex flex-col items-center justify-center py-6 px-4 shadow-2xl transition-all duration-300 ${getBackgroundClass()}`}>
      <span className={`text-sm uppercase tracking-widest ${getLabelClass()}`}>
        {label}
      </span>
      <span className={getTextClass()}>{formatValue(value)}</span>
    </div>
  );
};

export default DashboardCard;
