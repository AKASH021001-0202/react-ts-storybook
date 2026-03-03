import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
    title: 'Components/Checkbox',
    component: Checkbox,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
    args: {
        label: 'Default Checkbox',
    },
};

export const Checked: Story = {
    args: {
        label: 'Checked Checkbox',
        defaultChecked: true,
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled Checkbox',
        disabled: true,
    },
};

export const MiniList: Story = {
    render: () => (
        <div className="flex flex-col gap-3 p-6 bg-white rounded-2xl border border-gray-100 shadow-xl max-w-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Checklist</h3>
            <Checkbox label="Finish project documentation" defaultChecked />
            <Checkbox label="Record demo video" defaultChecked />
            <Checkbox label="Send update email" />
            <Checkbox label="Clean up codebase" />
        </div>
    ),
};
