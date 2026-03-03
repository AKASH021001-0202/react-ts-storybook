import React from 'react';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    hint?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
    label,
    error,
    hint,
    className = '',
    ...props
}) => {
    return (
        <div className={`flex flex-col gap-1.5 w-full ${className}`}>
            {label && <label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>}
            <textarea
                className={`w-full bg-[#F9F9F9] border-2 border-transparent rounded-2xl px-4 py-3 text-gray-900 placeholder:text-gray-400 
          transition-all duration-200 outline-none min-h-[120px] resize-y
          focus:bg-white focus:border-black/5 focus:ring-4 focus:ring-black/5
          ${error ? 'border-red-500/50 bg-red-50 focus:border-red-500 focus:ring-red-500/10' : ''}
          disabled:opacity-50 disabled:cursor-not-allowed`}
                {...props}
            />
            {error && <span className="text-xs font-medium text-red-500 ml-1">{error}</span>}
            {hint && !error && <span className="text-xs text-gray-400 ml-1">{hint}</span>}
        </div>
    );
};
