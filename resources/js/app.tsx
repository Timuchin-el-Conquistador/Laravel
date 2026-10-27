import { createInertiaApp } from "@inertiajs/react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { theme } from "./theme";
import { createRoot } from "react-dom/client";

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    progress: {
        color: "#4B5563",
    },
    setup({ App, props }) {
        if (typeof document === "undefined") {
            throw new Error("Document  not found");
        }

        const root = document.getElementById("app");

        if (!root) {
            throw new Error("Root element #app not found");
        }

        createRoot(root).render(
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <App {...props} />
            </ThemeProvider>,
        );
    },
});
