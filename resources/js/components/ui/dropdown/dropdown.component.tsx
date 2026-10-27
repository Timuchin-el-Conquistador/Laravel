import {
    FormControl,
    FormHelperText,
    InputLabel,
    MenuItem,
    Select,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import type { Ref } from "react";

type DropdownProps = {
    roles: string[];
    name?: string;
    value?: string;
    onChange?: (event: SelectChangeEvent<string>) => void;
    onBlur?: () => void;
    inputRef?: Ref<HTMLDivElement>;
    error?: boolean;
    helperText?: string;
    disabled?: boolean;
};

export const Dropdown = ({
    roles,
    name,
    value = "",
    onChange,
    onBlur,
    inputRef,
    error = false,
    helperText,
    disabled = false,
}: DropdownProps) => {
    return (
        <FormControl fullWidth required error={error}>
            <InputLabel id="role-label">Role</InputLabel>

            <Select
                labelId="role-label"
                id="role"
                name={name}
                label="Role"
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                inputRef={inputRef}
                disabled={disabled}
            >
                {roles.map((role) => (
                    <MenuItem key={role} value={role}>
                        {role.charAt(0).toUpperCase() + role.slice(1)}
                    </MenuItem>
                ))}
            </Select>

            {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
    );
};
