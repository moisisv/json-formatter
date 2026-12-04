"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { ThemeProvider, createTheme, alpha } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import {
  UI_COLORS,
  LIGHT_COLORS,
  SEMANTIC_COLORS,
  FONT_FAMILIES,
} from "../constants/designTokens";

const ColorModeContext = createContext({
  mode: "dark",
  toggleColorMode: () => {},
});

export const useColorMode = () => useContext(ColorModeContext);

function applyThemeToDom(nextMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (nextMode === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
  }
  document.body.setAttribute("data-theme", nextMode);
}

export default function ThemeRegistry({ children }) {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    const savedMode = localStorage.getItem("theme_mode");
    const initialMode = savedMode === "light" || savedMode === "dark" ? savedMode : "dark";
    setMode(initialMode);
    applyThemeToDom(initialMode);
  }, []);

  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () => {
        setMode((prevMode) => {
          const nextMode = prevMode === "light" ? "dark" : "light";
          localStorage.setItem("theme_mode", nextMode);
          applyThemeToDom(nextMode);
          return nextMode;
        });
      },
    }),
    [mode]
  );

  const theme = useMemo(() => {
    const isDark = mode === "dark";

    return createTheme({
      palette: {
        mode,
        primary: {
          main: SEMANTIC_COLORS.primary,
          light: SEMANTIC_COLORS.primaryLight,
          dark: SEMANTIC_COLORS.primaryDark,
          contrastText: "#FFFFFF",
        },
        secondary: {
          main: SEMANTIC_COLORS.secondary,
          light: "#33DFC5",
          dark: "#00A68E",
          contrastText: "#FFFFFF",
        },
        success: {
          main: SEMANTIC_COLORS.success,
          light: "#34D399",
          dark: "#059669",
          contrastText: "#FFFFFF",
        },
        warning: {
          main: SEMANTIC_COLORS.warning,
          light: "#FBBF24",
          dark: "#D97706",
          contrastText: "#FFFFFF",
        },
        error: {
          main: SEMANTIC_COLORS.error,
          light: "#F87171",
          dark: "#DC2626",
          contrastText: "#FFFFFF",
        },
        info: {
          main: SEMANTIC_COLORS.info,
          light: "#64B5F6",
          dark: "#1976D2",
          contrastText: "#FFFFFF",
        },
        background: {
          default: isDark ? UI_COLORS.canvas : LIGHT_COLORS.canvas,
          paper: isDark ? UI_COLORS.surface : LIGHT_COLORS.surface,
        },
        divider: isDark ? UI_COLORS.divider : LIGHT_COLORS.divider,
        text: {
          primary: isDark ? UI_COLORS.text : LIGHT_COLORS.text,
          secondary: isDark ? UI_COLORS.textSecondary : LIGHT_COLORS.textSecondary,
          disabled: isDark ? UI_COLORS.textMuted : LIGHT_COLORS.textMuted,
        },
        action: {
          hover: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.04)",
          selected: isDark ? "rgba(10, 143, 220, 0.18)" : "rgba(10, 143, 220, 0.10)",
        },
      },
      shape: {
        borderRadius: 8,
      },
      typography: {
        fontFamily: FONT_FAMILIES.sans,
        fontSize: 14,
        h1: {
          fontWeight: 700,
          fontSize: "2rem",
          lineHeight: 1.2,
          letterSpacing: "-0.025em",
        },
        h2: {
          fontWeight: 600,
          fontSize: "1.25rem",
          lineHeight: 1.35,
          letterSpacing: "-0.02em",
        },
        h3: {
          fontWeight: 600,
          fontSize: "1rem",
          lineHeight: 1.4,
        },
        h4: {
          fontWeight: 500,
          fontSize: "0.875rem",
          lineHeight: 1.4,
        },
        h5: {
          fontWeight: 600,
          fontSize: "0.875rem",
          lineHeight: 1.4,
        },
        h6: {
          fontWeight: 600,
          fontSize: "0.75rem",
          lineHeight: 1.4,
        },
        body1: {
          fontSize: "1rem",
          lineHeight: 1.6,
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
        MuiCssBaseline: {
          styleOverrides: {
            body: {
              backgroundColor: isDark ? UI_COLORS.canvas : LIGHT_COLORS.canvas,
              color: isDark ? UI_COLORS.text : LIGHT_COLORS.text,
            },
          },
        },
        MuiButton: {
          styleOverrides: {
            root: {
              textTransform: "none",
              borderRadius: "6px",
              fontWeight: 500,
              fontSize: "0.875rem",
              lineHeight: 1.5,
              transition:
                "background-color 75ms ease-out, border-color 75ms ease-out, opacity 75ms ease-out, box-shadow 75ms ease-out, color 75ms ease-out",
              "&:focus-visible": {
                outline: `2px solid ${SEMANTIC_COLORS.primary}`,
                outlineOffset: "2px",
              },
            },
            containedPrimary: {
              backgroundColor: UI_COLORS.primaryButton,
              color: UI_COLORS.primaryButtonText,
              boxShadow: isDark ? "none" : "0 1px 2px 0 rgba(0, 0, 0, 0.08)",
              border: `1px solid ${isDark ? "rgba(125, 176, 242, 0.25)" : "transparent"}`,
              "&:hover": {
                backgroundColor: "#2C59AC",
                boxShadow: isDark
                  ? "0 4px 16px rgba(0, 0, 0, 0.4)"
                  : "0 2px 6px rgba(53, 104, 196, 0.25)",
              },
            },
            outlined: {
              borderColor: isDark ? UI_COLORS.border : "rgba(0, 0, 0, 0.16)",
              backgroundColor: isDark ? UI_COLORS.surface : "rgba(0, 0, 0, 0.04)",
              color: isDark ? UI_COLORS.text : LIGHT_COLORS.text,
              "&:hover": {
                borderColor: isDark ? "#3E4E65" : "rgba(0, 0, 0, 0.28)",
                backgroundColor: isDark ? UI_COLORS.raised : "rgba(0, 0, 0, 0.08)",
              },
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: {
              backgroundImage: "none",
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              borderRadius: "8px",
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.borderSubtle,
              backgroundColor: isDark ? UI_COLORS.surface : LIGHT_COLORS.surface,
              boxShadow: isDark ? "none" : "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
            },
          },
        },
        MuiTextField: {
          styleOverrides: {
            root: {
              "& .MuiOutlinedInput-root": {
                borderRadius: "6px",
                backgroundColor: isDark ? UI_COLORS.input : LIGHT_COLORS.input,
                transition: "border-color 150ms ease, box-shadow 150ms ease",
                "& fieldset": {
                  borderColor: isDark ? UI_COLORS.border : "#CBD5E1",
                },
                "&:hover fieldset": {
                  borderColor: isDark ? "#43556E" : "#94A3B8",
                },
                "&.Mui-focused": {
                  boxShadow: `0 0 0 2px ${alpha(SEMANTIC_COLORS.primary, 0.3)}`,
                },
                "&.Mui-focused fieldset": {
                  borderColor: isDark ? UI_COLORS.interactive : SEMANTIC_COLORS.primary,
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
              backgroundColor: isDark
                ? "rgba(33, 43, 57, 0.95)"
                : "rgba(255, 255, 255, 0.95)",
              color: isDark ? UI_COLORS.text : "#1E293B",
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : "rgba(226, 232, 240, 0.9)",
              borderRadius: "6px",
              fontSize: "11px",
              fontWeight: 500,
              padding: "6px 10px",
              boxShadow: isDark
                ? "0 4px 20px rgba(0, 0, 0, 0.5)"
                : "0 4px 16px rgba(0, 0, 0, 0.12)",
            },
          },
        },
        MuiDialog: {
          styleOverrides: {
            paper: {
              borderRadius: "8px",
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
              backgroundColor: isDark ? UI_COLORS.surface : LIGHT_COLORS.surface,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            },
          },
        },
        MuiDivider: {
          styleOverrides: {
            root: {
              borderColor: isDark ? UI_COLORS.divider : LIGHT_COLORS.divider,
            },
          },
        },
      },
    });
  }, [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
