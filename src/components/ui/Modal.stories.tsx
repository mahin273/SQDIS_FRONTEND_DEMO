import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Modal } from './modal'
import { Button } from './button'
import { Input } from './input'

const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Modal>

const ModalDemo = ({ size = 'md', title, description }: { size?: 'sm' | 'md' | 'lg' | 'xl' | 'full', title?: string, description?: string }) => {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title={title}
        description={description}
        size={size}
      >
        <p className="text-zinc-600 dark:text-zinc-400">
          This is the modal content. You can put any content here.
        </p>
      </Modal>
    </>
  )
}

export const Default: Story = {
  render: () => <ModalDemo title="Modal Title" description="This is a description of the modal." />,
}

export const Small: Story = {
  render: () => <ModalDemo size="sm" title="Small Modal" />,
}

export const Large: Story = {
  render: () => <ModalDemo size="lg" title="Large Modal" description="This modal has more space for content." />,
}

export const ExtraLarge: Story = {
  render: () => <ModalDemo size="xl" title="Extra Large Modal" />,
}

export const Full: Story = {
  render: () => <ModalDemo size="full" title="Full Width Modal" description="This modal takes up most of the screen width." />,
}

export const WithForm: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Create Team</Button>
        <Modal 
          isOpen={isOpen} 
          onClose={() => setIsOpen(false)}
          title="Create New Team"
          description="Add a new team to your organization."
          size="md"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Team Name</label>
              <Input placeholder="Enter team name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Description</label>
              <Input placeholder="Enter description" />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>Create Team</Button>
            </div>
          </div>
        </Modal>
      </>
    )
  },
}

export const ConfirmationDialog: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    
    return (
      <>
        <Button variant="destructive" onClick={() => setIsOpen(true)}>Delete Project</Button>
        <Modal 
          isOpen={isOpen} 
          onClose={() => setIsOpen(false)}
          title="Delete Project"
          description="Are you sure you want to delete this project? This action cannot be undone."
          size="sm"
        >
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={() => setIsOpen(false)}>Delete</Button>
          </div>
        </Modal>
      </>
    )
  },
}

export const NoHeader: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Simple Modal</Button>
        <Modal 
          isOpen={isOpen} 
          onClose={() => setIsOpen(false)}
          size="sm"
        >
          <div className="text-center py-4">
            <p className="text-lg font-semibold text-zinc-900 dark:text-white">Success!</p>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">Your changes have been saved.</p>
            <Button className="mt-4" onClick={() => setIsOpen(false)}>Close</Button>
          </div>
        </Modal>
      </>
    )
  },
}
