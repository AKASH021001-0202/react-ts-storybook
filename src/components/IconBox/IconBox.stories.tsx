import type { Meta, StoryObj } from '@storybook/react';
import { IconBox } from './IconBox';
import { Star, Zap, Shield, Heart } from 'lucide-react';

const meta: Meta<typeof IconBox> = {
    title: 'Components/IconBox',
    component: IconBox,
    parameters: { layout: 'centered' },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof IconBox>;

export const Default: Story = {
    args: {
        icon: <Star />,
        variant: 'primary',
    },
};

export const Variants: Story = {
    render: () => (
        <div className="flex gap-4">
            <IconBox icon={<Zap />} variant="primary" />
            <IconBox icon={<Shield />} variant="secondary" />
            <IconBox icon={<Heart />} variant="outline" />
            <IconBox icon={<Star />} variant="ghost" />
        </div>
    ),
};

export const Sizes: Story = {
    render: () => (
        <div className="flex items-end gap-6">
            <IconBox icon={<Zap />} size="sm" />
            <IconBox icon={<Zap />} size="md" />
            <IconBox icon={<Zap />} size="lg" />
            <IconBox icon={<Zap />} size="xl" />
        </div>
    ),
};
