import React from 'react';

interface LinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Link: React.FC<LinkProps> = ({ to, children, className = '', onClick }) => {
  const baseClasses = 'transition-colors duration-200';
  
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onClick) {
      onClick(e);
    }
    // In a real app with proper routing, we'd use a router here
    console.log(`Navigating to: ${to}`);
  };
  
  return (
    <a 
      href={to} 
      className={`${baseClasses} ${className}`}
      onClick={handleClick}
    >
      {children}
    </a>
  );
};