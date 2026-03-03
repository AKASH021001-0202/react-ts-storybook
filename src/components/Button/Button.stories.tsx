import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';
import { Mail, ArrowRight, User, Settings, Star } from 'lucide-react';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    radius: 'xl',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="primary">Primary Black</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  ),
};

export const Radiuses: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button radius="none">None</Button>
      <Button radius="md">Medium</Button>
      <Button radius="lg">Large</Button>
      <Button radius="xl">Extra Large</Button>
      <Button radius="2xl">2XL</Button>
      <Button radius="full">Full Rounded</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <Button leftIcon={<Mail />}>Email Us</Button>
        <Button rightIcon={<ArrowRight />} variant="primary">Get Started</Button>
      </div>
      <div className="flex gap-4">
        <Button size="sm" leftIcon={<User />}>Small Avatar</Button>
        <Button size="xl" rightIcon={<Settings />}>Open Settings</Button>
      </div>
      <div className="flex gap-4">
        <Button variant="outline" radius="full" leftIcon={<Star />}>Rounded Icon</Button>
      </div>
    </div>
  ),
};