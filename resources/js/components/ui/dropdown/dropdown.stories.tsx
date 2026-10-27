import type { Meta, StoryObj } from "@storybook/react-vite";

import { Dropdown } from "./dropdown.component";

const meta = {
    title: "UI/Dropdown",
    component: Dropdown,
    args: {
        roles: ["admin", "user", "manager"],
    },
} satisfies Meta<typeof Dropdown>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: "",
    },
};

export const Selected: Story = {
    args: {
        value: "user",
    },
};

export const Error: Story = {
    args: {
        value: "",
        error: true,
        helperText: "Please select a role",
    },
};

export const Disabled: Story = {
    args: {
        value: "admin",
        disabled: true,
    },
};