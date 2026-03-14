import type { Meta, StoryObj } from '@storybook/react'
import { Avatar } from './avatar'

const meta: Meta<typeof Avatar> = {
  title: 'UI/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const Default: Story = {
  args: {
    alt: 'John Doe',
    size: 'md',
  },
}

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: 'Jane Smith',
    size: 'md',
  },
}

export const WithFallback: Story = {
  args: {
    fallback: 'AC',
    size: 'md',
  },
}

export const Small: Story = {
  args: {
    alt: 'Small Avatar',
    size: 'sm',
  },
}

export const Medium: Story = {
  args: {
    alt: 'Medium Avatar',
    size: 'md',
  },
}

export const Large: Story = {
  args: {
    alt: 'Large Avatar',
    size: 'lg',
  },
}

export const ExtraLarge: Story = {
  args: {
    alt: 'Extra Large Avatar',
    size: 'xl',
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar alt="Small" size="sm" />
      <Avatar alt="Medium" size="md" />
      <Avatar alt="Large" size="lg" />
      <Avatar alt="Extra Large" size="xl" />
    </div>
  ),
}

export const TeamAvatars: Story = {
  render: () => (
    <div className="flex -space-x-2">
      <Avatar src="https://i.pravatar.cc/150?img=1" alt="User 1" size="md" className="ring-2 ring-black" />
      <Avatar src="https://i.pravatar.cc/150?img=2" alt="User 2" size="md" className="ring-2 ring-black" />
      <Avatar src="https://i.pravatar.cc/150?img=3" alt="User 3" size="md" className="ring-2 ring-black" />
      <Avatar fallback="+5" size="md" className="ring-2 ring-black" />
    </div>
  ),
}

export const BrokenImage: Story = {
  args: {
    src: 'https://broken-image-url.com/image.jpg',
    alt: 'Broken Image',
    size: 'lg',
  },
}
