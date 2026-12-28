"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import NextLink, { type LinkProps } from "next/link";
import { forwardRef, type ReactNode } from "react";

/** Lets any MUI component with an `href` navigate through the Next.js router. */
const LinkBehavior = forwardRef<HTMLAnchorElement, LinkProps>(function LinkBehavior(props, ref) {
  return <NextLink ref={ref} {...props} />;
});

const theme = createTheme({
  cssVariables: true,
  breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1280, xl: 1536 } },
  palette: {
    primary: { main: "#0d2242", dark: "#081730", light: "#2c466e", contrastText: "#ffffff" },
    secondary: { main: "#cfa84f", dark: "#7d5d17", light: "#e6cb8b", contrastText: "#0d2242" },
    text: { primary: "#14233b", secondary: "#4b586c" },
    background: { default: "#ffffff", paper: "#ffffff" },
    grey: { 100: "#f4f6f9" },
    divider: "#dce1e9",
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "var(--font-sans), system-ui, sans-serif",
    h1: { fontSize: "clamp(2.375rem, 5vw, 3.75rem)", fontWeight: 600, lineHeight: 1.08, letterSpacing: "-0.025em", textWrap: "balance" },
    h2: { fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)", fontWeight: 600, lineHeight: 1.18, letterSpacing: "-0.018em", textWrap: "balance" },
    h3: { fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.35, letterSpacing: "-0.005em" },
    subtitle1: { fontSize: "1.1875rem", lineHeight: 1.6 },
    body1: { fontSize: "1.0625rem", lineHeight: 1.65 },
    body2: { fontSize: "0.9688rem", lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 600, fontSize: "1rem" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollPaddingTop: 88 },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": { animationDuration: "0.01ms !important", transitionDuration: "0.01ms !important" },
        },
      },
    },
    MuiButtonBase: { defaultProps: { LinkComponent: LinkBehavior } },
    MuiLink: { defaultProps: { component: LinkBehavior } as object },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiCard: { defaultProps: { variant: "outlined" } },
    MuiChip: { styleOverrides: { label: { fontWeight: 600 } } },
  },
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
