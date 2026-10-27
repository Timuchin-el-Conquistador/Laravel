import { styled } from "@mui/material/styles";
import MuiButton from "@mui/material/Button";
import type { ButtonType } from "./button.types";

export const StyledButton = styled(MuiButton, {
    shouldForwardProp: (prop) => prop !== "buttonType",
})<{ buttonType: ButtonType }>(({ theme, buttonType }) => {
    const variants = {
        primary: {
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            transition: theme.transitions.create(["background-color", "color"]),
            "&:hover": {
                backgroundColor: theme.palette.common.white,
                color: theme.palette.primary.main,
                border:`0.1rem solid ${theme.palette.primary.main}`,
            },
        },
        secondary: {
            backgroundColor: theme.palette.secondary.main,
            color: theme.palette.secondary.contrastText,
            "&:hover": {
                backgroundColor: theme.palette.secondary.dark,
            },
        },
        danger: {
            backgroundColor: theme.palette.error.main,
            color: theme.palette.error.contrastText,
            "&:hover": {
                backgroundColor: theme.palette.error.dark,
            },
        },
        text: {
            backgroundColor: "transparent",
            color: theme.palette.primary.main,
            boxShadow: "none",
            "&:hover": {
                backgroundColor: theme.palette.action.hover,
                boxShadow: "none",
            },
        },
    };

    return {
        border: 0,
        borderRadius: theme.shape.borderRadius,
        boxShadow: theme.shadows[2],
        minHeight: "3rem",
        padding: `${theme.spacing(1)} ${theme.spacing(3)}`,
        ...theme.typography.button,
        textTransform: "none",
        ...variants[buttonType],
    };
});
