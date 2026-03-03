import React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  radius?: 'none' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  radius = 'xl',
  leftIcon,
  rightIcon,
  className = '',
  ...props
}) => {
  const base = "font-semibold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"

  const variants = {
    primary: "bg-black text-white hover:bg-black/90 shadow-lg shadow-black/5",
    secondary: "bg-gray-100 text-black hover:bg-gray-200",
    outline: "border-2 border-gray-200 text-black hover:border-black",
    ghost: "bg-transparent text-black hover:bg-black/5"
  }

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base",
    xl: "px-9 py-4 text-lg"
  }

  const radiuses = {
    none: "rounded-none",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    '2xl': "rounded-2xl",
    full: "rounded-full"
  }

  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
    xl: "w-6 h-6"
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${radiuses[radius]} ${className}`}
      {...props}
    >
      {leftIcon && (
        <span className={`${iconSizes[size]} flex items-center justify-center shrink-0`}>
          {React.isValidElement(leftIcon)
            ? React.cloneElement(leftIcon as React.ReactElement<any>, { className: 'w-full h-full' })
            : leftIcon}
        </span>
      )}
      {children && <span className="leading-none">{children}</span>}
      {rightIcon && (
        <span className={`${iconSizes[size]} flex items-center justify-center shrink-0`}>
          {React.isValidElement(rightIcon)
            ? React.cloneElement(rightIcon as React.ReactElement<any>, { className: 'w-full h-full' })
            : rightIcon}
        </span>
      )}
    </button>
  )
}