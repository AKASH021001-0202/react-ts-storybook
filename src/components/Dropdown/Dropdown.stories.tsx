import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown } from './Dropdown';
import { Layout, Shield, Zap, Star } from 'lucide-react';
import React from 'react';

const meta: Meta<typeof Dropdown> = {
    title: 'Components/Dropdown',
    component: Dropdown,
    parameters: { layout: 'centered' },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

const options = [
    { label: 'Basic Analytics', value: '1', icon: <Zap /> },
    { label: 'Security Suite', value: '2', icon: <Shield /> },
    { label: 'Design System', value: '3', icon: <Layout /> },
    { label: 'Premium Features', value: 'premium', icon: <Star /> },
];

export const Default: Story = {
    args: {
        label: 'Select Service',
        options,
        placeholder: 'Choose a service...',
        searchable: false,
    },
};

export const Searchable: Story = {
    args: {
        label: 'Search Settings',
        options,
        placeholder: 'Type to filter...',
        searchable: true,
    },
};

export const WithPreselected: Story = {
    args: {
        label: 'Active Plan',
        options,
        value: 'premium',
    },
};
