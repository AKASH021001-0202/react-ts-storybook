import type { Meta, StoryObj } from '@storybook/react';
import { Search } from './Search';

const meta: Meta<typeof Search> = {
    title: 'Components/Search',
    component: Search,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Search>;

export const Default: Story = {
    args: {
        placeholder: 'What are you looking for?',
    },
};

export const WithValue: Story = {
    args: {
        placeholder: 'Search for anything...',
        value: 'React components',
    },
};

export const CustomWidth: Story = {
    render: () => (
        <div className="w-[600px]">
            <Search placeholder="Search across all categories..." />
        </div>
    ),
};

export const HeroSearch: Story = {
    render: () => (
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-20 rounded-[3rem] shadow-2xl flex flex-col items-center gap-6">
            <h2 className="text-3xl font-bold text-white mb-2">Find your next component</h2>
            <Search className="scale-110 shadow-2xl" placeholder="Search templates, icons, and more..." />
            <p className="text-indigo-100 text-sm opacity-80 mt-2 italic">Try "Radio Button" or "Glassmorphism UI"</p>
        </div>
    ),
};
