import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';
import { Mail, Lock, User } from 'lucide-react';

const meta: Meta<typeof Input> = {
    title: 'Components/Input',
    component: Input,
    parameters: { layout: 'centered' },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
    args: {
        label: 'Email Address',
        placeholder: 'Enter your email',
        type: 'email',
    },
};

export const WithIcon: Story = {
    args: {
        label: 'Username',
        placeholder: 'john_doe',
        icon: <User />,
    },
};

export const Password: Story = {
    args: {
        label: 'Password',
        placeholder: '••••••••',
        type: 'password',
        icon: <Lock />,
    },
};

export const Number: Story = {
    args: {
        label: 'Age',
        placeholder: '25',
        type: 'number',
    },
};

export const DateOfBirth: Story = {
    args: {
        label: 'Date of Birth',
        type: 'date',
    },
};

export const File: Story = {
    args: {
        label: 'Upload File',
        type: 'file',
    },
};

export const Error: Story = {
    args: {
        label: 'Email Address',
        placeholder: 'Enter your email',
        defaultValue: 'invalid-email',
        error: 'Please enter a valid email address',
        icon: <Mail />,
    },
};

