import type { Meta, StoryObj } from '@storybook/react'
import { ScoreGauge } from './ScoreGauge'

const meta: Meta<typeof ScoreGauge> = {
  title: 'Charts/ScoreGauge',
  component: ScoreGauge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    score: {
      control: { type: 'range', min: 0, max: 100 },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    showLabel: {
      control: 'boolean',
    },
    animated: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof ScoreGauge>

export const Default: Story = {
  args: {
    score: 85,
    size: 'md',
    showLabel: true,
  },
}

export const Excellent: Story = {
  args: {
    score: 95,
    size: 'md',
  },
}

export const Good: Story = {
  args: {
    score: 75,
    size: 'md',
  },
}

export const NeedsImprovement: Story = {
  args: {
    score: 55,
    size: 'md',
  },
}

export const Poor: Story = {
  args: {
    score: 35,
    size: 'md',
  },
}

export const Small: Story = {
  args: {
    score: 85,
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    score: 85,
    size: 'lg',
  },
}

export const NoLabel: Story = {
  args: {
    score: 85,
    showLabel: false,
  },
}

export const NotAnimated: Story = {
  args: {
    score: 85,
    animated: false,
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="text-center">
        <ScoreGauge score={85} size="sm" />
        <p className="mt-2 text-xs text-zinc-400">Small</p>
      </div>
      <div className="text-center">
        <ScoreGauge score={85} size="md" />
        <p className="mt-2 text-xs text-zinc-400">Medium</p>
      </div>
      <div className="text-center">
        <ScoreGauge score={85} size="lg" />
        <p className="mt-2 text-xs text-zinc-400">Large</p>
      </div>
    </div>
  ),
}

export const ScoreRange: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <div className="text-center">
        <ScoreGauge score={95} size="sm" />
        <p className="mt-2 text-xs text-zinc-400">Excellent</p>
      </div>
      <div className="text-center">
        <ScoreGauge score={75} size="sm" />
        <p className="mt-2 text-xs text-zinc-400">Good</p>
      </div>
      <div className="text-center">
        <ScoreGauge score={55} size="sm" />
        <p className="mt-2 text-xs text-zinc-400">Fair</p>
      </div>
      <div className="text-center">
        <ScoreGauge score={35} size="sm" />
        <p className="mt-2 text-xs text-zinc-400">Poor</p>
      </div>
    </div>
  ),
}

export const DeveloperScores: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-8 p-6 bg-zinc-900 rounded-lg">
      <div className="text-center">
        <ScoreGauge score={95} size="md" />
        <p className="mt-3 text-white font-medium">Alice Cooper</p>
        <p className="text-xs text-zinc-400">Core Platform</p>
      </div>
      <div className="text-center">
        <ScoreGauge score={88} size="md" />
        <p className="mt-3 text-white font-medium">Bob Smith</p>
        <p className="text-xs text-zinc-400">Frontend</p>
      </div>
      <div className="text-center">
        <ScoreGauge score={79} size="md" />
        <p className="mt-3 text-white font-medium">Charlie Brown</p>
        <p className="text-xs text-zinc-400">Backend</p>
      </div>
    </div>
  ),
}
