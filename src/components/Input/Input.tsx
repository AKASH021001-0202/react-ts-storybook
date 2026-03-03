import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, className = '', ...props }) => {
    return (
        <div className={`flex flex-col gap-1.5 w-full ${className}`}>
            {label && <label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>}
            <div className="relative group">
                {icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors">
                        {icon}
                    </div>
                )}
                <input
                    className={`w-full bg-[#F9F9F9] border-2 border-transparent rounded-2xl px-4 py-3 text-gray-900 placeholder:text-gray-400 
            transition-all duration-200 outline-none
            focus:bg-white focus:border-black/5 focus:ring-4 focus:ring-black/5
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-red-500/50 bg-red-50 focus:border-red-500 focus:ring-red-500/10' : ''}
            disabled:opacity-50 disabled:cursor-not-allowed`}
                    {...props}
                />
            </div>
            {error && <span className="text-xs font-medium text-red-500 ml-1">{error}</span>}
        </div>
    );
};
