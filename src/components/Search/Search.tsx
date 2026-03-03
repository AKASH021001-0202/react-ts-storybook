import React, { useState } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';

export interface SearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
    onSearch?: (value: string) => void;
    showToggle?: boolean;
}

export const Search: React.FC<SearchProps> = ({
    onSearch,
    className = '',
    placeholder = 'What are you looking for?',
    ...props
}) => {
    const [value, setValue] = useState('');

    const handleClear = () => {
        setValue('');
        if (onSearch) onSearch('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (onSearch) onSearch(value);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className={`relative flex items-center w-full max-w-md bg-[#F4F4F4] border border-gray-200 rounded-2xl p-1 shadow-sm transition-all duration-300 focus-within:ring-2 focus-within:ring-black/5 focus-within:border-gray-300 ${className}`}
        >
            <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={placeholder}
                className="flex-1 bg-transparent px-4 py-2 text-gray-800 placeholder:text-gray-400 focus:outline-none"
                {...props}
            />

            {value && (
                <button
                    type="button"
                    onClick={handleClear}
                    className="p-1 hover:bg-gray-200 rounded-full transition-colors mr-1"
                >
                    <X className="w-4 h-4 text-gray-400" />
                </button>
            )}

            <button
                type="submit"
                className="flex items-center justify-center bg-black text-white p-2.5 rounded-xl hover:bg-black/90 active:scale-95 transition-all shadow-md"
            >
                <SearchIcon className="w-5 h-5" />
            </button>
        </form>
    );
};
