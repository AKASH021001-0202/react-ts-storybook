import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check } from 'lucide-react';

export interface DropdownOption {
    label: string;
    value: string;
    icon?: React.ReactNode;
}

export interface DropdownProps {
    label?: string;
    options: DropdownOption[];
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    searchable?: boolean;
    className?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
    label,
    options,
    value,
    onChange,
    placeholder = 'Select an option',
    searchable = true,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => opt.value === value);
    const filteredOptions = options.filter(opt =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className={`flex flex-col gap-1.5 w-full max-w-sm relative ${className}`} ref={containerRef}>
            {label && <label className="text-sm font-bold text-gray-900 ml-1">{label}</label>}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center justify-between w-full bg-white border-2 border-gray-100 rounded-2xl px-5 py-3.5 text-left transition-all duration-300 shadow-sm
          ${isOpen ? 'border-black ring-4 ring-black/5' : 'hover:border-gray-200 hover:shadow-md'}`}
            >
                <div className="flex items-center gap-3">
                    {selectedOption?.icon && <span className="text-gray-500">{selectedOption.icon}</span>}
                    <span className={`${!selectedOption ? 'text-gray-400' : 'text-gray-900 font-medium'}`}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-black' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
                    {searchable && (
                        <div className="p-3 border-b border-gray-50 flex items-center gap-2 bg-gray-50/50">
                            <Search className="w-4 h-4 text-gray-400" />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Search..."
                                className="bg-transparent border-none outline-none text-sm w-full"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    )}
                    <div className="max-h-64 overflow-y-auto p-2">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => {
                                        onChange?.(option.value);
                                        setIsOpen(false);
                                        setSearchTerm('');
                                    }}
                                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all mb-1
                    ${value === option.value
                                            ? 'bg-black text-white'
                                            : 'hover:bg-gray-50 text-gray-700 active:scale-95'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        {option.icon && <span className={value === option.value ? 'text-white' : 'text-gray-400'}>{option.icon}</span>}
                                        <span className="font-medium text-sm">{option.label}</span>
                                    </div>
                                    {value === option.value && <Check className="w-4 h-4" />}
                                </button>
                            ))
                        ) : (
                            <div className="px-4 py-8 text-center">
                                <p className="text-sm text-gray-400">No results found for "{searchTerm}"</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
