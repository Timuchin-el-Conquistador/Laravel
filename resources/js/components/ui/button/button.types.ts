export const BUTTON_TYPES = {
    PRIMARY: 'primary',
    SECONDARY: 'secondary',
    DANGER: 'danger',
    TEXT: 'text',
} as const;

export type ButtonType =
    (typeof BUTTON_TYPES)[keyof typeof BUTTON_TYPES];