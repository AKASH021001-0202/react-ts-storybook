import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
    title: 'Components/Radio',
    component: Radio,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Radio>;

export const Default: Story = {
    args: {
        label: 'Default Radio',
        name: 'example',
    },
};

export const Checked: Story = {
    args: {
        label: 'Checked Radio',
        name: 'example',
        checked: true,
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled Radio',
        name: 'example',
        disabled: true,
    },
};

export const Group: Story = {
    render: () => (
        <div className="flex flex-col gap-3 p-6 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Select an option</h3>
            <Radio label="Option One" name="group1" defaultChecked />
            <Radio label="Option Two" name="group1" />
            <Radio label="Option Three" name="group1" />
        </div>
    ),
};
