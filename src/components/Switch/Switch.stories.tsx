import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
    title: 'Components/Switch',
    component: Switch,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
    args: {
        label: 'Combo',
    },
};

export const Checked: Story = {
    args: {
        label: 'Checked Option',
        checked: true,
    },
};

export const CustomLabel: Story = {
    args: {
        label: 'Enable Notifications',
        defaultChecked: true,
    },
};
