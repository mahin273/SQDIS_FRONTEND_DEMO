import type { Meta, StoryObj } from '@storybook/react'
import { TrendChart } from './TrendChart'

// Generate sample data
const generateData = (days: number, baseValue: number, variance: number) => {
  return Array.from({ length: days }, (_, i) => ({
    date: new Date(Date.now() - (days - 1 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    value: Math.round(baseValue + (Math.random() - 0.5) * variance),
  }))
}

const meta: Meta<typeof TrendChart> = {
  title: 'Charts/TrendChart',
  component: TrendChart,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['blue', 'green', 'purple', 'amber'],
    },
    showGrid: {
      control: 'boolean',
    },
    showArea: {
      control: 'boolean',
    },
    height: {
      control: { type: 'range', min: 100, max: 400 },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[600px] p-4 bg-zinc-900 rounded-lg">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof TrendChart>

export const Default: Story = {
  args: {
    data: generateData(14, 80, 20),
    height: 250,
    color: 'blue',
  },
}

export const Green: Story = {
  args: {
    data: generateData(14, 85, 15),
    height: 250,
    color: 'green',
  },
}

export const Purple: Story = {
  args: {
    data: generateData(14, 75, 25),
    height: 250,
    color: 'purple',
  },
}

export const Amber: Story = {
  args: {
    data: generateData(14, 70, 30),
    height: 250,
    color: 'amber',
  },
}

export const LineOnly: Story = {
  args: {
    data: generateData(14, 80, 20),
    height: 250,
    showArea: false,
    color: 'blue',
  },
}

export const NoGrid: Story = {
  args: {
    data: generateData(14, 80, 20),
    height: 250,
    showGrid: false,
    color: 'blue',
  },
}

export const ThirtyDays: Story = {
  args: {
    data: generateData(30, 80, 20),
    height: 250,
    color: 'blue',
  },
}

export const DQSScoreTrend: Story = {
  render: () => (
    <div className="space-y-2">
      <h3 className="text-white font-semibold">DQS Score Trend</h3>
      <p className="text-sm text-zinc-400">Last 14 days</p>
      <TrendChart 
        data={generateData(14, 82, 10)} 
        height={200} 
        color="blue"
        valueFormatter={(v) => `${v}%`}
      />
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-[600px] p-4 bg-zinc-900 rounded-lg">
        <Story />
      </div>
    ),
  ],
}

export const CoverageTrend: Story = {
  render: () => (
    <div className="space-y-2">
      <h3 className="text-white font-semibold">Test Coverage</h3>
      <p className="text-sm text-zinc-400">Trending upward</p>
      <TrendChart 
        data={[
          { date: 'Jan 1', value: 72 },
          { date: 'Jan 8', value: 74 },
          { date: 'Jan 15', value: 76 },
          { date: 'Jan 22', value: 78 },
          { date: 'Jan 29', value: 81 },
          { date: 'Feb 5', value: 83 },
          { date: 'Feb 12', value: 85 },
        ]} 
        height={200} 
        color="green"
        valueFormatter={(v) => `${v}%`}
      />
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-[600px] p-4 bg-zinc-900 rounded-lg">
        <Story />
      </div>
    ),
  ],
}

export const CommitActivity: Story = {
  render: () => (
    <div className="space-y-2">
      <h3 className="text-white font-semibold">Commit Activity</h3>
      <p className="text-sm text-zinc-400">Daily commits</p>
      <TrendChart 
        data={[
          { date: 'Mon', value: 12 },
          { date: 'Tue', value: 18 },
          { date: 'Wed', value: 25 },
          { date: 'Thu', value: 22 },
          { date: 'Fri', value: 30 },
          { date: 'Sat', value: 8 },
          { date: 'Sun', value: 5 },
        ]} 
        height={200} 
        color="purple"
        showArea={false}
      />
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-[600px] p-4 bg-zinc-900 rounded-lg">
        <Story />
      </div>
    ),
  ],
}

export const AllColors: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <div className="p-4 bg-zinc-900 rounded-lg">
        <p className="text-sm text-zinc-400 mb-2">Blue</p>
        <TrendChart data={generateData(7, 80, 15)} height={120} color="blue" />
      </div>
      <div className="p-4 bg-zinc-900 rounded-lg">
        <p className="text-sm text-zinc-400 mb-2">Green</p>
        <TrendChart data={generateData(7, 80, 15)} height={120} color="green" />
      </div>
      <div className="p-4 bg-zinc-900 rounded-lg">
        <p className="text-sm text-zinc-400 mb-2">Purple</p>
        <TrendChart data={generateData(7, 80, 15)} height={120} color="purple" />
      </div>
      <div className="p-4 bg-zinc-900 rounded-lg">
        <p className="text-sm text-zinc-400 mb-2">Amber</p>
        <TrendChart data={generateData(7, 80, 15)} height={120} color="amber" />
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-[700px]">
        <Story />
      </div>
    ),
  ],
}
