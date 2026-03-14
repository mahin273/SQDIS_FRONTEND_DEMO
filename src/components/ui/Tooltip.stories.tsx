import type { Meta, StoryObj } from '@storybook/react'
import { Tooltip } from './tooltip'
import { Button } from './button'
import { Info, HelpCircle, Settings } from 'lucide-react'

const meta: Meta<typeof Tooltip> = {
  title: 'UI/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    side: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {
  args: {
    content: 'This is a tooltip',
    children: <Button>Hover me</Button>,
  },
}

export const Top: Story = {
  args: {
    content: 'Tooltip on top',
    side: 'top',
    children: <Button>Top</Button>,
  },
}

export const Bottom: Story = {
  args: {
    content: 'Tooltip on bottom',
    side: 'bottom',
    children: <Button>Bottom</Button>,
  },
}

export const Left: Story = {
  args: {
    content: 'Tooltip on left',
    side: 'left',
    children: <Button>Left</Button>,
  },
}

export const Right: Story = {
  args: {
    content: 'Tooltip on right',
    side: 'right',
    children: <Button>Right</Button>,
  },
}

export const AllPositions: Story = {
  render: () => (
    <div className="flex gap-8">
      <Tooltip content="Top tooltip" side="top">
        <Button variant="outline">Top</Button>
      </Tooltip>
      <Tooltip content="Bottom tooltip" side="bottom">
        <Button variant="outline">Bottom</Button>
      </Tooltip>
      <Tooltip content="Left tooltip" side="left">
        <Button variant="outline">Left</Button>
      </Tooltip>
      <Tooltip content="Right tooltip" side="right">
        <Button variant="outline">Right</Button>
      </Tooltip>
    </div>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <span className="text-zinc-400">DQS Score</span>
      <Tooltip content="Developer Quality Score measures code quality, test coverage, and review participation.">
        <Info className="h-4 w-4 text-zinc-500 cursor-help" />
      </Tooltip>
    </div>
  ),
}

export const HelpIcon: Story = {
  render: () => (
    <Tooltip content="Click to view settings">
      <button className="p-2 rounded-lg hover:bg-zinc-800 transition-colors">
        <Settings className="h-5 w-5 text-zinc-400" />
      </button>
    </Tooltip>
  ),
}

export const LongContent: Story = {
  args: {
    content: 'This is a longer tooltip that contains more detailed information about the element.',
    children: <Button variant="ghost"><HelpCircle className="h-4 w-4" /></Button>,
  },
}

export const InContext: Story = {
  render: () => (
    <div className="p-4 bg-zinc-900 rounded-lg space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white font-medium">Test Coverage</span>
          <Tooltip content="Percentage of code covered by automated tests">
            <Info className="h-4 w-4 text-zinc-500 cursor-help" />
          </Tooltip>
        </div>
        <span className="text-green-400 font-bold">85%</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white font-medium">Code Churn</span>
          <Tooltip content="Percentage of recently modified code that was changed again">
            <Info className="h-4 w-4 text-zinc-500 cursor-help" />
          </Tooltip>
        </div>
        <span className="text-amber-400 font-bold">12%</span>
      </div>
    </div>
  ),
}
