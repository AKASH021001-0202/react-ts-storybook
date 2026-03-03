import type { Meta, StoryObj } from '@storybook/react';
import { InputWithButton } from './InputWithButton';

const meta: Meta<typeof InputWithButton> = {
    title: 'Components/InputWithButton',
    component: InputWithButton,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof InputWithButton>;

export const Default: Story = {
    args: {
        placeholder: 'Enter Mail or Mobile Number',
        buttonText: 'Send OTP',
    },
};

export const CustomPlaceholder: Story = {
    args: {
        placeholder: 'Enter your referral code',
        buttonText: 'Apply',
    },
};
