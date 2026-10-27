import type { ButtonProps as MuiButtonProps } from "@mui/material";
import type { ButtonType } from "./button.types";
import { StyledButton } from "./button.styles";

type ButtonPropsType = Omit<MuiButtonProps, "variant" | "color"> & {
    buttonType?: ButtonType;
};

export function Button({
    buttonType = "primary",
    className,
    ...props
}: ButtonPropsType) {
    return <StyledButton {...props} buttonType={buttonType} />;
}
