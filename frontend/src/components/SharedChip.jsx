"use client";

import React from "react";
import { Chip, useTheme, Box } from "@mui/material";
import { alpha } from "@mui/material/styles";

export default function SharedChip({
  label,
  color = "primary",
  icon,
  dot = false,
  sx = {},
  size = "small",
  ...props
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const colorMap = {
    primary: {
      bg: isDark ? "rgba(59, 130, 246, 0.16)" : "rgba(37, 99, 235, 0.1)",
      text: isDark ? "#60a5fa" : "#2563eb",
      border: isDark ? "rgba(59, 130, 246, 0.35)" : "rgba(37, 99, 235, 0.25)",
      glow: "#3b82f6",
    },
    secondary: {
      bg: isDark ? "rgba(239, 68, 68, 0.16)" : "rgba(220, 38, 38, 0.1)",
      text: isDark ? "#f87171" : "#dc2626",
      border: isDark ? "rgba(239, 68, 68, 0.35)" : "rgba(220, 38, 38, 0.25)",
      glow: "#ef4444",
    },
    success: {
      bg: isDark ? "rgba(16, 185, 129, 0.18)" : "rgba(5, 150, 105, 0.12)",
      text: isDark ? "#34d399" : "#059669",
      border: isDark ? "rgba(16, 185, 129, 0.4)" : "rgba(5, 150, 105, 0.3)",
      glow: "#10b981",
    },
    warning: {
      bg: isDark ? "rgba(245, 158, 11, 0.16)" : "rgba(217, 119, 6, 0.1)",
      text: isDark ? "#fbbf24" : "#d97706",
      border: isDark ? "rgba(245, 158, 11, 0.35)" : "rgba(217, 119, 6, 0.25)",
      glow: "#f59e0b",
    },
    error: {
      bg: isDark ? "rgba(239, 68, 68, 0.16)" : "rgba(220, 38, 38, 0.1)",
      text: isDark ? "#f87171" : "#dc2626",
      border: isDark ? "rgba(239, 68, 68, 0.35)" : "rgba(220, 38, 38, 0.25)",
      glow: "#ef4444",
    },
    info: {
      bg: isDark ? "rgba(59, 130, 246, 0.16)" : "rgba(37, 99, 235, 0.1)",
      text: isDark ? "#93c5fd" : "#2563eb",
      border: isDark ? "rgba(59, 130, 246, 0.35)" : "rgba(37, 99, 235, 0.25)",
      glow: "#60a5fa",
    },
    neutral: {
      bg: isDark ? "rgba(30, 41, 59, 0.6)" : "rgba(226, 232, 240, 0.8)",
      text: isDark ? "#94a3b8" : "#475569",
      border: isDark ? "#1e293b" : "rgba(15, 23, 42, 0.12)",
      glow: "#64748b",
    },
  };

  const currentTheme = colorMap[color] || colorMap.primary;

  return (
    <Chip
      label={
        dot ? (
          <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
            <Box
              component="span"
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: currentTheme.text,
                boxShadow: `0 0 6px ${currentTheme.glow}`,
              }}
            />
            {label}
          </Box>
        ) : (
          label
        )
      }
      icon={icon}
      size={size}
      sx={{
        bgcolor: currentTheme.bg,
        color: currentTheme.text,
        border: "1px solid",
        borderColor: currentTheme.border,
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        fontWeight: 700,
        fontSize: size === "small" ? "0.72rem" : "0.8rem",
        letterSpacing: "0.02em",
        height: size === "small" ? 22 : 26,
        borderRadius: "6px",
        cursor: "default",
        transition: "all 0.15s ease",
        "& .MuiChip-icon": {
          color: "inherit",
          fontSize: "0.95rem",
          ml: 0.75,
        },
        ...sx,
      }}
      {...props}
    />
  );
}
