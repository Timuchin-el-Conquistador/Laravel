import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './button.component';

const meta = {
    title: 'UI/Button',
    component: Button,
    args: {
        children: 'Sign Up',
        fullWidth: false,
    },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        buttonType: 'primary',
    },
};

export const Secondary: Story = {
    args: {
        buttonType: 'secondary',
    },
};

export const Danger: Story = {
    args: {
        buttonType: 'danger',
    },
};

export const Text: Story = {
    args: {
        buttonType: 'text',
    },
};
