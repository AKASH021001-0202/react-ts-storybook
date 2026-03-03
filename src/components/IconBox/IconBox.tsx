import React from 'react';

export interface IconBoxProps {
    icon: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
}

export const IconBox: React.FC<IconBoxProps> = ({
    icon,
    variant = 'primary',
    size = 'md',
    className = ''
}) => {
    const sizeStyles = {
        sm: 'w-8 h-8 p-1.5 rounded-lg',
        md: 'w-11 h-11 p-2.5 rounded-xl',
        lg: 'w-14 h-14 p-3.5 rounded-2xl',
        xl: 'w-20 h-20 p-5 rounded-[2rem]'
    };

    const variantStyles = {
        primary: 'bg-black text-white shadow-lg shadow-black/10',
        secondary: 'bg-gray-100 text-gray-900',
        outline: 'border-2 border-gray-100 text-gray-700',
        ghost: 'bg-black/5 text-black hover:bg-black/10'
    };

    const iconSizes = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-7 h-7',
        xl: 'w-10 h-10'
    };

    return (
        <div className={`grid place-items-center transition-all duration-300 active:scale-95 shrink-0 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
            {React.isValidElement(icon)
                ? React.cloneElement(icon as React.ReactElement<any>, {
                    className: `${iconSizes[size]} block`,
                    strokeWidth: 2.5
                })
                : icon
            }
        </div>
    );
};
