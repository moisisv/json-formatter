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
      document.body.setAttribute("data-theme", savedMode);
    } else {
      document.body.setAttribute("data-theme", "dark");
    }
  }, []);

  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () => {
        setMode((prevMode) => {
          const nextMode = prevMode === "light" ? "dark" : "light";
          localStorage.setItem("theme_mode", nextMode);
          document.body.setAttribute("data-theme", nextMode);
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
            main: mode === "dark" ? "#38bdf8" : "#0284c7", // Electric Sky / Sapphire
            light: mode === "dark" ? "#7dd3fc" : "#38bdf8",
            dark: mode === "dark" ? "#0284c7" : "#0369a1",
            contrastText: mode === "dark" ? "#0f172a" : "#ffffff",
          },
          secondary: {
            main: mode === "dark" ? "#a78bfa" : "#7c3aed", // Royal Violet
            light: mode === "dark" ? "#c4b5fd" : "#8b5cf6",
            dark: mode === "dark" ? "#7c3aed" : "#6d28d9",
          },
          success: {
            main: mode === "dark" ? "#34d399" : "#059669",
            light: mode === "dark" ? "#6ee7b7" : "#10b981",
            dark: mode === "dark" ? "#059669" : "#047857",
          },
          warning: {
            main: mode === "dark" ? "#fbbf24" : "#d97706",
            light: mode === "dark" ? "#fcd34d" : "#f59e0b",
            dark: mode === "dark" ? "#d97706" : "#b45309",
          },
          error: {
            main: mode === "dark" ? "#f87171" : "#dc2626",
            light: mode === "dark" ? "#fca5a5" : "#ef4444",
            dark: mode === "dark" ? "#dc2626" : "#b91c1c",
          },
          info: {
            main: mode === "dark" ? "#60a5fa" : "#2563eb",
          },
          background: {
            default: mode === "dark" ? "#090b10" : "#f8fafc",
            paper: mode === "dark" ? "rgba(15, 23, 42, 0.75)" : "rgba(255, 255, 255, 0.85)",
          },
          divider: mode === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.08)",
          text: {
            primary: mode === "dark" ? "#f8fafc" : "#0f172a",
            secondary: mode === "dark" ? "#94a3b8" : "#475569",
            disabled: mode === "dark" ? "#64748b" : "#94a3b8",
          },
          action: {
            hover: mode === "dark" ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.04)",
            selected: mode === "dark" ? "rgba(56, 189, 248, 0.12)" : "rgba(2, 132, 199, 0.1)",
          },
        },
        shape: {
          borderRadius: 10,
        },
        typography: {
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          h3: {
            fontWeight: 700,
            fontSize: "1.875rem",
            lineHeight: 1.25,
            letterSpacing: "-0.03em",
          },
          h4: {
            fontWeight: 700,
            fontSize: "1.5rem",
            lineHeight: 1.3,
            letterSpacing: "-0.025em",
          },
          h5: {
            fontWeight: 600,
            fontSize: "1.25rem",
            lineHeight: 1.35,
            letterSpacing: "-0.02em",
          },
          h6: {
            fontWeight: 600,
            fontSize: "1rem",
            lineHeight: 1.4,
            letterSpacing: "-0.015em",
          },
          body1: {
            fontSize: "0.9375rem",
            lineHeight: 1.55,
          },
          body2: {
            fontSize: "0.875rem",
            lineHeight: 1.5,
          },
          caption: {
            fontSize: "0.75rem",
            lineHeight: 1.4,
            letterSpacing: "0.02em",
          },
        },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: {
                transition: "background-color 0.25s ease, color 0.25s ease",
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: "none",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "0.875rem",
                letterSpacing: "0.01em",
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "translateY(-1px)",
                },
                "&:active": {
                  transform: "translateY(0)",
                },
              },
              containedPrimary: {
                background:
                  mode === "dark"
                    ? "linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)"
                    : "linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)",
                boxShadow:
                  mode === "dark"
                    ? "0 4px 14px 0 rgba(56, 189, 248, 0.35)"
                    : "0 4px 14px 0 rgba(2, 132, 199, 0.3)",
                color: "#ffffff",
                "&:hover": {
                  background:
                    mode === "dark"
                      ? "linear-gradient(135deg, #60a5fa 0%, #1d4ed8 100%)"
                      : "linear-gradient(135deg, #0369a1 0%, #1e40af 100%)",
                  boxShadow:
                    mode === "dark"
                      ? "0 6px 20px 0 rgba(56, 189, 248, 0.45)"
                      : "0 6px 20px 0 rgba(2, 132, 199, 0.4)",
                },
              },
              containedSecondary: {
                background:
                  mode === "dark"
                    ? "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)"
                    : "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                boxShadow:
                  mode === "dark"
                    ? "0 4px 14px 0 rgba(167, 139, 250, 0.35)"
                    : "0 4px 14px 0 rgba(124, 58, 237, 0.3)",
                color: "#ffffff",
              },
              outlined: {
                backdropFilter: "blur(8px)",
                borderColor: mode === "dark" ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.15)",
                "&:hover": {
                  borderColor: mode === "dark" ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.3)",
                  backgroundColor: mode === "dark" ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.04)",
                },
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: "none",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: "14px",
                border: "1px solid",
                borderColor: mode === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.06)",
                boxShadow:
                  mode === "dark"
                    ? "0 8px 32px 0 rgba(0, 0, 0, 0.4), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)"
                    : "0 8px 32px 0 rgba(31, 38, 135, 0.07), inset 0 1px 0 0 rgba(255, 255, 255, 0.8)",
                transition: "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease",
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  backgroundColor:
                    mode === "dark" ? "rgba(15, 23, 42, 0.5)" : "rgba(255, 255, 255, 0.6)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  transition: "all 0.2s ease",
                  "& fieldset": {
                    borderColor: mode === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
                  },
                  "&:hover fieldset": {
                    borderColor: mode === "dark" ? "rgba(56, 189, 248, 0.4)" : "rgba(2, 132, 199, 0.4)",
                  },
                  "&.Mui-focused": {
                    boxShadow:
                      mode === "dark"
                        ? "0 0 0 3px rgba(56, 189, 248, 0.2)"
                        : "0 0 0 3px rgba(2, 132, 199, 0.15)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: mode === "dark" ? "#38bdf8" : "#0284c7",
                    borderWidth: "1px",
                  },
                },
              },
            },
          },
          MuiTooltip: {
            styleOverrides: {
              tooltip: {
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                backgroundColor: mode === "dark" ? "rgba(15, 23, 42, 0.9)" : "rgba(30, 41, 59, 0.95)",
                border: "1px solid",
                borderColor: mode === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.2)",
                borderRadius: "8px",
                fontSize: "0.75rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.25)",
              },
            },
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                borderRadius: "16px",
                border: "1px solid",
                borderColor: mode === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.08)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                backgroundColor: mode === "dark" ? "rgba(15, 23, 42, 0.85)" : "rgba(255, 255, 255, 0.9)",
                boxShadow: "0 24px 48px -12px rgba(0, 0, 0, 0.5)",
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
        {/* Ambient floating glow decorative blobs */}
        <div className="ambient-glow-wrapper" aria-hidden="true">
          <div className="ambient-orb-1" />
          <div className="ambient-orb-2" />
        </div>
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
