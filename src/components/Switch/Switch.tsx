import React from 'react';

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    checked?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Switch: React.FC<SwitchProps> = ({ label, checked, onChange, className = '', ...props }) => {
    return (
        <label className={`flex items-center cursor-pointer group select-none ${className}`}>
            {label && <span className="mr-3 text-sm font-semibold text-gray-700">{label}</span>}
            <div className="relative">
                <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={checked}
                    onChange={onChange}
                    {...props}
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full transition-colors duration-200 
          peer-checked:bg-black peer-focus:ring-2 peer-focus:ring-gray-300">
                </div>
                <div className="absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-200 
          peer-checked:translate-x-5">
                </div>
            </div>
        </label>
    );
};
