
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, selected, onClick, className = '' }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        p-6 rounded-2xl border transition-all duration-200 cursor-pointer
        ${selected 
          ? 'border-black bg-black text-white shadow-lg' 
          : 'border-gray-200 bg-white hover:border-gray-400 text-gray-900'}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
