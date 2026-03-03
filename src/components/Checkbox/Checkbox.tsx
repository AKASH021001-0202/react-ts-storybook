import React from 'react';
import { Check } from 'lucide-react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, className = '', ...props }) => {
    return (
        <label className={`group flex items-center cursor-pointer space-x-3 select-none ${props.disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
            <div className="relative flex items-center justify-center">
                <input
                    type="checkbox"
                    className="peer sr-only"
                    {...props}
                />
                <div className="w-5 h-5 border-2 border-gray-300 rounded-lg transition-all duration-200 
          group-hover:border-black 
          peer-checked:border-black peer-checked:bg-black 
          peer-focus-visible:ring-2 peer-focus-visible:ring-black/20 peer-focus-visible:ring-offset-2">
                </div>
                <Check className="absolute w-3.5 h-3.5 text-white transition-opacity duration-200 opacity-0 
          peer-checked:opacity-100" strokeWidth={3} />
            </div>
            {label && (
                <span className="text-gray-700 font-medium transition-colors group-hover:text-gray-900 group-peer-checked:text-black">
                    {label}
                </span>
            )}
        </label>
    );
};
