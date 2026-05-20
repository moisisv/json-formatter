"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const ColorModeContext = createContext({
  mode: "dark",
  toggleColorMode: () => {},
});

export const useColorMode = () => useContext(ColorModeContext);

export default function ThemeRegistry({ children }) {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    const savedMode = localStorage.getItem("theme_mode");
    if (savedMode) {
      setMode(savedMode);
    }
  }, []);

  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () => {
        setMode((prevMode) => {
          const nextMode = prevMode === "light" ? "dark" : "light";
          localStorage.setItem("theme_mode", nextMode);
          return nextMode;
        });
      },
    }),
    [mode]
  );

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === "dark" ? "#64b5f6" : "#1976d2", // Premium blue
            light: mode === "dark" ? "#9be5ff" : "#4791db",
            dark: mode === "dark" ? "#3085c3" : "#115293",
          },
          secondary: {
            main: mode === "dark" ? "#b39ddb" : "#673ab7", // Premium purple
          },
          background: {
            default: mode === "dark" ? "#0f0f11" : "#f4f6f8", // Glassmorphism backdrop compatible
            paper: mode === "dark" ? "#18181c" : "#ffffff",
          },
          divider: mode === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
          text: {
            primary: mode === "dark" ? "#f3f4f6" : "#1f2937",
            secondary: mode === "dark" ? "#9ca3af" : "#4b5563",
            disabled: mode === "dark" ? "#4b5563" : "#9ca3af",
          },
        },
        typography: {
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          h3: {
            fontWeight: 600,
            fontSize: "1.875rem",
            lineHeight: 1.3,
          },
          h4: {
            fontWeight: 600,
            fontSize: "1.5rem",
            lineHeight: 1.4,
          },
          h5: {
            fontWeight: 600,
            fontSize: "1.25rem",
            lineHeight: 1.4,
          },
          h6: {
            fontWeight: 500,
            fontSize: "1rem",
            lineHeight: 1.5,
          },
          body1: {
            fontSize: "0.9375rem",
            lineHeight: 1.5,
          },
          body2: {
            fontSize: "0.875rem",
            lineHeight: 1.5,
          },
          caption: {
            fontSize: "0.75rem",
            lineHeight: 1.4,
          },
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: "none",
                borderRadius: "6px",
                fontWeight: 500,
                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease",
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: "6px",
                border: "1px solid",
                boxShadow: "none",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                "& .MuiOutlinedInput-root": {
                  borderRadius: "6px",
                  transition: "border-color 0.2s ease",
                },
              },
            },
          },
        },
      }),
    [mode]
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
