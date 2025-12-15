import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'dark';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 text-sm font-semibold tracking-wide transition-all duration-300 transform hover:-translate-y-1";
  
  const variants = {
    primary: "bg-brand-accent text-brand-dark hover:bg-yellow-400 shadow-lg shadow-yellow-500/20",
    secondary: "bg-white text-brand-dark hover:bg-gray-100 shadow-md",
    outline: "border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-dark",
    dark: "bg-brand-dark text-white hover:bg-slate-800 shadow-lg"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;