import React from 'react';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Radio: React.FC<RadioProps> = ({ label, className = '', ...props }) => {
    return (
        <label className={`group flex items-center cursor-pointer space-x-3 select-none ${props.disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
            <div className="relative flex items-center justify-center">
                <input
                    type="radio"
                    className="peer sr-only"
                    {...props}
                />
                <div className="w-5 h-5 border-2 border-gray-300 rounded-full transition-all duration-200 
          group-hover:border-black 
          peer-checked:border-black peer-checked:bg-black 
          peer-focus-visible:ring-2 peer-focus-visible:ring-black/20 peer-focus-visible:ring-offset-2">
                </div>
                <div className="absolute w-2 h-2 bg-white rounded-full transition-transform duration-200 scale-0 
          peer-checked:scale-100">
                </div>
            </div>
            {label && (
                <span className="text-gray-700 font-medium transition-colors group-hover:text-gray-900 group-peer-checked:text-black">
                    {label}
                </span>
            )}
        </label>
    );
};
