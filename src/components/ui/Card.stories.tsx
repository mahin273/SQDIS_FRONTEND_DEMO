import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card'
import { Button } from './button'
import { Badge } from './badge'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'dark' },
  },
  tags: ['autodocs'],
  argTypes: {
    hover: {
      control: 'boolean',
    },
    glow: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-zinc-400">This is the card content area where you can put any content.</p>
      </CardContent>
    </Card>
  ),
}

export const WithHover: Story = {
  render: () => (
    <Card className="w-[350px]" hover>
      <CardHeader>
        <CardTitle>Hover Card</CardTitle>
        <CardDescription>Hover over me to see the effect</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-zinc-400">This card has hover effects enabled.</p>
      </CardContent>
    </Card>
  ),
}

export const WithGlow: Story = {
  render: () => (
    <Card className="w-[350px]" hover glow>
      <CardHeader>
        <CardTitle>Glow Card</CardTitle>
        <CardDescription>With glow effect on hover</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-zinc-400">This card has both hover and glow effects.</p>
      </CardContent>
    </Card>
  ),
}

export const WithFooter: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Project Settings</CardTitle>
        <CardDescription>Manage your project configuration</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-zinc-400">Configure your project settings and preferences here.</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary">Save</Button>
      </CardFooter>
    </Card>
  ),
}

export const StatsCard: Story = {
  render: () => (
    <Card className="w-[200px]" hover>
      <CardContent className="pt-6">
        <div className="text-center">
          <p className="text-3xl font-bold text-white">156</p>
          <p className="text-sm text-zinc-400 mt-1">Total Developers</p>
        </div>
      </CardContent>
    </Card>
  ),
}

export const DeveloperCard: Story = {
  render: () => (
    <Card className="w-[350px]" hover>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Alice Cooper</CardTitle>
          <Badge variant="success">Active</Badge>
        </div>
        <CardDescription>alice@example.com</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xl font-bold text-white">95</p>
            <p className="text-xs text-zinc-400">DQS</p>
          </div>
          <div>
            <p className="text-xl font-bold text-white">120</p>
            <p className="text-xs text-zinc-400">Commits</p>
          </div>
          <div>
            <p className="text-xl font-bold text-white">45</p>
            <p className="text-xs text-zinc-400">Reviews</p>
          </div>
        </div>
      </CardContent>
    </Card>
  ),
}

export const CardGrid: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <Card hover>
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">42</p>
            <p className="text-sm text-zinc-400">Repositories</p>
          </div>
        </CardContent>
      </Card>
      <Card hover>
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">8</p>
            <p className="text-sm text-zinc-400">Teams</p>
          </div>
        </CardContent>
      </Card>
      <Card hover>
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">156</p>
            <p className="text-sm text-zinc-400">Developers</p>
          </div>
        </CardContent>
      </Card>
      <Card hover>
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-sm text-zinc-400">Projects</p>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
}
