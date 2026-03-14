import type { Meta, StoryObj } from '@storybook/react'
import { Progress } from './progress'

const meta: Meta<typeof Progress> = {
  title: 'UI/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    value: {
      control: { type: 'range', min: 0, max: 100 },
    },
    showLabel: {
      control: 'boolean',
    },
    animated: {
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[400px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Progress>

export const Default: Story = {
  args: {
    value: 60,
    variant: 'default',
  },
}

export const WithLabel: Story = {
  args: {
    value: 75,
    showLabel: true,
  },
}

export const Success: Story = {
  args: {
    value: 90,
    variant: 'success',
  },
}

export const Warning: Story = {
  args: {
    value: 50,
    variant: 'warning',
  },
}

export const Danger: Story = {
  args: {
    value: 25,
    variant: 'danger',
  },
}

export const Small: Story = {
  args: {
    value: 60,
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    value: 60,
    size: 'lg',
  },
}

export const NotAnimated: Story = {
  args: {
    value: 60,
    animated: false,
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-zinc-400 mb-2">Default (60%)</p>
        <Progress value={60} variant="default" />
      </div>
      <div>
        <p className="text-sm text-zinc-400 mb-2">Success (90%)</p>
        <Progress value={90} variant="success" />
      </div>
      <div>
        <p className="text-sm text-zinc-400 mb-2">Warning (50%)</p>
        <Progress value={50} variant="warning" />
      </div>
      <div>
        <p className="text-sm text-zinc-400 mb-2">Danger (25%)</p>
        <Progress value={25} variant="danger" />
      </div>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-zinc-400 mb-2">Small</p>
        <Progress value={60} size="sm" />
      </div>
      <div>
        <p className="text-sm text-zinc-400 mb-2">Medium</p>
        <Progress value={60} size="md" />
      </div>
      <div>
        <p className="text-sm text-zinc-400 mb-2">Large</p>
        <Progress value={60} size="lg" />
      </div>
    </div>
  ),
}

export const CoverageIndicator: Story = {
  render: () => (
    <div className="space-y-4 p-4 bg-zinc-900 rounded-lg">
      <h3 className="text-white font-semibold">Test Coverage</h3>
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-zinc-400">auth-service</span>
            <span className="text-green-400">92%</span>
          </div>
          <Progress value={92} variant="success" size="sm" />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-zinc-400">api-gateway</span>
            <span className="text-blue-400">78%</span>
          </div>
          <Progress value={78} variant="default" size="sm" />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-zinc-400">legacy-utils</span>
            <span className="text-red-400">35%</span>
          </div>
          <Progress value={35} variant="danger" size="sm" />
        </div>
      </div>
    </div>
  ),
}

export const GoalProgress: Story = {
  render: () => (
    <div className="space-y-2 p-4 bg-zinc-900 rounded-lg">
      <div className="flex justify-between items-center">
        <h3 className="text-white font-semibold">Q1 Coverage Goal</h3>
        <span className="text-sm text-zinc-400">82 / 90%</span>
      </div>
      <Progress value={82} max={90} variant="default" size="lg" />
      <p className="text-xs text-zinc-500">8% remaining to reach target</p>
    </div>
  ),
}
