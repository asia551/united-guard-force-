import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  // Added type prop to support button types (e.g., "submit")
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ children, to, onClick, variant = 'primary', className, type = 'button' }) => {
  const baseClasses = `px-6 py-3 rounded-md font-semibold text-lg transition-all duration-300 ease-in-out whitespace-nowrap`;

  const primaryClasses = `bg-accent text-primary hover:bg-light-gold hover:text-white shadow-lg`;
  const secondaryClasses = `border-2 border-accent text-accent hover:bg-accent hover:text-primary shadow-lg`;

  const classes = `${baseClasses} ${variant === 'primary' ? primaryClasses : secondaryClasses} ${className || ''}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes} type={type}>
      {children}
    </button>
  );
};

export default Button;