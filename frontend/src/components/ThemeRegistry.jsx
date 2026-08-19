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
            main: mode === "dark" ? "#3b82f6" : "#2563eb", // Electric Sapphire / Cobalt Blue
            light: mode === "dark" ? "#60a5fa" : "#3b82f6",
            dark: mode === "dark" ? "#1d4ed8" : "#1e40af",
            contrastText: "#ffffff",
          },
          secondary: {
            main: mode === "dark" ? "#ef4444" : "#dc2626", // Anosys Red / Crimson Accent
            light: mode === "dark" ? "#f87171" : "#ef4444",
            dark: mode === "dark" ? "#dc2626" : "#b91c1c",
            contrastText: "#ffffff",
          },
          success: {
            main: mode === "dark" ? "#10b981" : "#059669", // Emerald Rating Green
            light: mode === "dark" ? "#34d399" : "#10b981",
            dark: mode === "dark" ? "#059669" : "#047857",
            contrastText: "#ffffff",
          },
          warning: {
            main: mode === "dark" ? "#f59e0b" : "#d97706", // Amber Star Gold
            light: mode === "dark" ? "#fbbf24" : "#f59e0b",
            dark: mode === "dark" ? "#d97706" : "#b45309",
            contrastText: "#ffffff",
          },
          error: {
            main: mode === "dark" ? "#ef4444" : "#dc2626",
            light: mode === "dark" ? "#f87171" : "#ef4444",
            dark: mode === "dark" ? "#dc2626" : "#991b1b",
          },
          info: {
            main: mode === "dark" ? "#60a5fa" : "#2563eb",
            light: mode === "dark" ? "#93c5fd" : "#3b82f6",
            dark: mode === "dark" ? "#2563eb" : "#1d4ed8",
          },
          background: {
            default: mode === "dark" ? "#060811" : "#f8fafc",
            paper: mode === "dark" ? "rgba(11, 15, 28, 0.9)" : "rgba(255, 255, 255, 0.9)",
          },
          divider: mode === "dark" ? "#1e293b" : "rgba(15, 23, 42, 0.08)",
          text: {
            primary: mode === "dark" ? "#ffffff" : "#0f172a",
            secondary: mode === "dark" ? "#94a3b8" : "#475569",
            disabled: mode === "dark" ? "#64748b" : "#94a3b8",
          },
          action: {
            hover: mode === "dark" ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.04)",
            selected: mode === "dark" ? "rgba(59, 130, 246, 0.16)" : "rgba(37, 99, 235, 0.1)",
          },
        },
        shape: {
          borderRadius: 8,
        },
        typography: {
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          h3: {
            fontWeight: 800,
            fontSize: "1.875rem",
            lineHeight: 1.25,
            letterSpacing: "-0.03em",
          },
          h4: {
            fontWeight: 800,
            fontSize: "1.5rem",
            lineHeight: 1.3,
            letterSpacing: "-0.025em",
          },
          h5: {
            fontWeight: 700,
            fontSize: "1.25rem",
            lineHeight: 1.35,
            letterSpacing: "-0.02em",
          },
          h6: {
            fontWeight: 700,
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
                    ? "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
                    : "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                boxShadow:
                  mode === "dark"
                    ? "0 4px 14px 0 rgba(37, 99, 235, 0.35)"
                    : "0 4px 14px 0 rgba(37, 99, 235, 0.3)",
                color: "#ffffff",
                border: mode === "dark" ? "1px solid rgba(96, 165, 250, 0.3)" : "none",
                "&:hover": {
                  background:
                    mode === "dark"
                      ? "linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)"
                      : "linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)",
                  boxShadow:
                    mode === "dark"
                      ? "0 6px 20px 0 rgba(37, 99, 235, 0.45)"
                      : "0 6px 20px 0 rgba(37, 99, 235, 0.4)",
                },
              },
              containedSecondary: {
                background:
                  mode === "dark"
                    ? "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"
                    : "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                boxShadow:
                  mode === "dark"
                    ? "0 4px 14px 0 rgba(239, 68, 68, 0.35)"
                    : "0 4px 14px 0 rgba(220, 38, 38, 0.3)",
                color: "#ffffff",
                border: mode === "dark" ? "1px solid rgba(248, 113, 113, 0.3)" : "none",
              },
              outlined: {
                backdropFilter: "blur(8px)",
                borderColor: mode === "dark" ? "#1e293b" : "rgba(0, 0, 0, 0.15)",
                backgroundColor: mode === "dark" ? "rgba(11, 15, 28, 0.5)" : "rgba(255, 255, 255, 0.5)",
                "&:hover": {
                  borderColor: mode === "dark" ? "#3b82f6" : "#2563eb",
                  backgroundColor: mode === "dark" ? "rgba(59, 130, 246, 0.08)" : "rgba(37, 99, 235, 0.04)",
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
                borderRadius: "12px",
                border: "1px solid",
                borderColor: mode === "dark" ? "#1e293b" : "rgba(0, 0, 0, 0.06)",
                backgroundColor: mode === "dark" ? "rgba(11, 15, 28, 0.85)" : "rgba(255, 255, 255, 0.9)",
                boxShadow:
                  mode === "dark"
                    ? "0 8px 32px 0 rgba(0, 0, 0, 0.45), inset 0 1px 0 0 rgba(255, 255, 255, 0.04)"
                    : "0 8px 32px 0 rgba(31, 38, 135, 0.07), inset 0 1px 0 0 rgba(255, 255, 255, 0.8)",
                transition: "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease",
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor:
                    mode === "dark" ? "#080c17" : "rgba(255, 255, 255, 0.8)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  transition: "all 0.2s ease",
                  "& fieldset": {
                    borderColor: mode === "dark" ? "#1e293b" : "rgba(0, 0, 0, 0.12)",
                  },
                  "&:hover fieldset": {
                    borderColor: mode === "dark" ? "#3b82f6" : "#2563eb",
                  },
                  "&.Mui-focused": {
                    boxShadow:
                      mode === "dark"
                        ? "0 0 0 3px rgba(59, 130, 246, 0.2)"
                        : "0 0 0 3px rgba(37, 99, 235, 0.15)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: mode === "dark" ? "#3b82f6" : "#2563eb",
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
                backgroundColor: mode === "dark" ? "#0f172a" : "rgba(30, 41, 59, 0.95)",
                border: "1px solid",
                borderColor: mode === "dark" ? "#1e293b" : "rgba(255, 255, 255, 0.2)",
                borderRadius: "6px",
                fontSize: "0.75rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.35)",
              },
            },
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                borderRadius: "14px",
                border: "1px solid",
                borderColor: mode === "dark" ? "#1e293b" : "rgba(0, 0, 0, 0.08)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                backgroundColor: mode === "dark" ? "rgba(11, 15, 28, 0.95)" : "rgba(255, 255, 255, 0.95)",
                boxShadow: "0 24px 48px -12px rgba(0, 0, 0, 0.6)",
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
        {/* Ambient Dark Slate Background Canvas */}
        <div className="ambient-glow-wrapper" aria-hidden="true">
          <div className="ambient-orb-1" />
          <div className="ambient-orb-2" />
        </div>
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
