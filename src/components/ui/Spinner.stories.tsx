import type { Meta, StoryObj } from '@storybook/react'
import { Spinner, LoadingOverlay } from './spinner'

const meta: Meta<typeof Spinner> = {
  title: 'UI/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Spinner>

export const Default: Story = {
  args: {
    size: 'md',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <div className="text-center">
        <Spinner size="sm" />
        <p className="mt-2 text-xs text-zinc-400">Small</p>
      </div>
      <div className="text-center">
        <Spinner size="md" />
        <p className="mt-2 text-xs text-zinc-400">Medium</p>
      </div>
      <div className="text-center">
        <Spinner size="lg" />
        <p className="mt-2 text-xs text-zinc-400">Large</p>
      </div>
    </div>
  ),
}

export const InButton: Story = {
  render: () => (
    <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white">
      <Spinner size="sm" className="border-white border-t-transparent" />
      Loading...
    </button>
  ),
}

export const WithText: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-3">
      <Spinner size="lg" />
      <p className="text-sm text-zinc-400">Loading data...</p>
    </div>
  ),
}

export const Overlay: Story = {
  render: () => (
    <div className="relative h-[300px] w-[400px] bg-zinc-800 rounded-lg">
      <div className="p-4">
        <h3 className="text-white font-semibold">Content behind overlay</h3>
        <p className="text-zinc-400 text-sm mt-2">This content is covered by the loading overlay.</p>
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-lg">
        <div className="flex flex-col items-center gap-3">
          <Spinner size="lg" />
          <p className="text-sm text-white">Loading...</p>
        </div>
      </div>
    </div>
  ),
}
