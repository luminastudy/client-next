import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from './Textarea'

const meta: Meta<typeof Textarea> = {
  title: 'UI/Textarea',
  component: Textarea,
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
  decorators: [
    (Story) => (
      <div style={{ width: '400px' }}>
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  args: {
    label: 'Message',
    placeholder: 'Enter your message',
    fullWidth: true,
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Tell us about yourself',
    helperText: 'Maximum 500 characters',
    fullWidth: true,
  },
}

export const WithError: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter description',
    value: 'Too short',
    error: 'Description must be at least 50 characters',
    fullWidth: true,
  },
}

export const Required: Story = {
  args: {
    label: 'Feedback',
    placeholder: 'Share your feedback',
    required: true,
    fullWidth: true,
  },
}

export const Disabled: Story = {
  args: {
    label: 'Notes',
    value: 'This content cannot be edited.',
    disabled: true,
    fullWidth: true,
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Textarea label="Small" size="sm" placeholder="Small textarea" fullWidth />
      <Textarea label="Medium" size="md" placeholder="Medium textarea" fullWidth />
      <Textarea label="Large" size="lg" placeholder="Large textarea" fullWidth />
    </div>
  ),
}

export const WithRows: Story = {
  args: {
    label: 'Long Form',
    placeholder: 'Write your story...',
    rows: 8,
    fullWidth: true,
  },
}
