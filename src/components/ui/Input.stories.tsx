import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './input'
import { Mail, Search, Lock, User } from 'lucide-react'

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
}

export const WithLabel: Story = {
  render: () => (
    <div className="w-[300px] space-y-2">
      <label className="text-sm font-medium text-zinc-200">Email</label>
      <Input type="email" placeholder="Enter your email" />
    </div>
  ),
}

export const WithIcon: Story = {
  args: {
    placeholder: 'Search...',
    icon: <Search className="h-4 w-4" />,
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
}

export const WithError: Story = {
  args: {
    placeholder: 'Enter email',
    error: 'Please enter a valid email address',
    defaultValue: 'invalid-email',
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
}

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input',
    disabled: true,
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
}

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password',
    icon: <Lock className="h-4 w-4" />,
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
}

export const LoginForm: Story = {
  render: () => (
    <div className="w-[350px] space-y-4 p-6 bg-zinc-900 rounded-lg">
      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-200">Email</label>
        <Input 
          type="email" 
          placeholder="you@example.com" 
          icon={<Mail className="h-4 w-4" />}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-200">Password</label>
        <Input 
          type="password" 
          placeholder="••••••••" 
          icon={<Lock className="h-4 w-4" />}
        />
      </div>
    </div>
  ),
}

export const SearchInput: Story = {
  render: () => (
    <div className="w-[400px]">
      <Input 
        placeholder="Search developers, teams, projects..." 
        icon={<Search className="h-4 w-4" />}
      />
    </div>
  ),
}

export const AllTypes: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <Input type="text" placeholder="Text input" />
      <Input type="email" placeholder="Email input" />
      <Input type="password" placeholder="Password input" />
      <Input type="number" placeholder="Number input" />
      <Input type="date" />
    </div>
  ),
}
