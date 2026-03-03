import React, { useState, useRef, useEffect } from 'react';

export interface OTPBoxProps {
    length?: number;
    onComplete?: (code: string) => void;
    label?: string;
    error?: string;
}

export const OTPBox: React.FC<OTPBoxProps> = ({ length = 6, onComplete, label, error }) => {
    const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (value: string, index: number) => {
        const cleanValue = value.replace(/[^0-9]/g, '');
        if (!cleanValue && value !== '') return;

        const newOtp = [...otp];
        newOtp[index] = cleanValue.substring(cleanValue.length - 1);
        setOtp(newOtp);

        // Auto focus next
        if (cleanValue && index < length - 1) {
            inputs.current[index + 1]?.focus();
        }

        if (newOtp.every(val => val !== '') && onComplete) {
            onComplete(newOtp.join(''));
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="flex flex-col gap-4">
            {label && <label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>}
            <div className="flex justify-between gap-2 sm:gap-4">
                {otp.map((digit, index) => (
                    <div key={index} className="relative flex-1 max-w-[64px] aspect-square">
                        <input
                            ref={(el) => { inputs.current[index] = el; }}
                            type="text"
                            inputMode="numeric"
                            value={digit}
                            onChange={(e) => handleChange(e.target.value, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            className={`w-full h-full text-center text-xl font-bold bg-white border border-gray-200 rounded-2xl transition-all outline-none
                                focus:border-black focus:ring-4 focus:ring-black/5
                                ${digit ? 'border-black' : ''}
                                ${error ? 'border-red-500 bg-red-50' : ''}`}
                        />
                        {!digit && (
                            <span className="absolute inset-0 flex items-center justify-center text-gray-300 pointer-events-none text-2xl font-light">
                                -
                            </span>
                        )}
                    </div>
                ))}
            </div>
            {error && <span className="text-xs font-medium text-red-500 ml-1">{error}</span>}
        </div>
    );
};
