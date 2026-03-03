import React from 'react';

export interface InputWithButtonProps extends React.InputHTMLAttributes<HTMLInputElement> {
    buttonText: string;
    onButtonClick?: () => void;
}

export const InputWithButton: React.FC<InputWithButtonProps> = ({
    buttonText,
    onButtonClick,
    className = '',
    ...props
}) => {
    return (
        <div className={`flex items-center w-full bg-white border border-gray-200 rounded-2xl p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-black/5 ${className}`}>
            <input
                className="flex-1 bg-transparent px-4 py-2.5 text-gray-900 placeholder:text-gray-400 outline-none"
                {...props}
            />
            <button
                type="button"
                onClick={onButtonClick}
                className="bg-black text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-black/90 active:scale-95 transition-all whitespace-nowrap"
            >
                {buttonText}
            </button>
        </div>
    );
};
