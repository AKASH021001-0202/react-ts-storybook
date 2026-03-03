import type { Meta, StoryObj } from '@storybook/react';
import { OTPBox } from './OTPBox';

const meta: Meta<typeof OTPBox> = {
    title: 'Components/OTPBox',
    component: OTPBox,
    parameters: { layout: 'centered' },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof OTPBox>;

export const Default: Story = {
    args: {
        label: 'Verification Code',
        length: 4,
    },
};

export const SixDigits: Story = {
    args: {
        label: 'Enter 6-digit PIN',
        length: 6,
    },
};

export const Error: Story = {
    args: {
        label: 'Verification Code',
        error: 'Incorrect code. Please try again.',
    },
};
