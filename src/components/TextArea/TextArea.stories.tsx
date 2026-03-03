import type { Meta, StoryObj } from '@storybook/react';
import { TextArea } from './TextArea';

const meta: Meta<typeof TextArea> = {
    title: 'Components/TextArea',
    component: TextArea,
    parameters: { layout: 'centered' },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TextArea>;

export const Default: Story = {
    args: {
        label: 'Bio',
        placeholder: 'Tell us about yourself...',
    },
};

export const WithHint: Story = {
    args: {
        label: 'Message',
        placeholder: 'Type your message here...',
        hint: 'Max 500 characters',
    },
};

export const Error: Story = {
    args: {
        label: 'Description',
        placeholder: 'Detailed product description...',
        defaultValue: 'Too short',
        error: 'Description must be at least 20 characters long.',
    },
};

export const Disabled: Story = {
    args: {
        label: 'System Notes',
        disabled: true,
        value: 'Automated response system is currently offline.',
    },
};
