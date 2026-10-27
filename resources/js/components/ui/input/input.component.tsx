import { TextField } from '@mui/material';
import type { TextFieldProps } from '@mui/material';

export type InputPropsType = TextFieldProps;

export const Input = ({
    name,
    type = 'text',
    placeholder,
    required = false,
    ...props
}: InputPropsType) => {
    return (
        <TextField
            {...props}
            id={name}
            name={name}
            type={type}
            placeholder={placeholder}
            required={required}
            fullWidth
        />
    );
};