"use client";

import React from "react";
import { Chip, useTheme, Box } from "@mui/material";
import { UI_COLORS, UI_RADIUS } from "../constants/designTokens";

export default function SharedChip({
  label,
  color = "primary",
  icon,
  dot = false,
  pulse = false,
  pill = false,
  sx = {},
  size = "small",
  ...props
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const colorMap = {
    primary: {
      bg: isDark ? "rgba(10, 143, 220, 0.18)" : "rgba(10, 143, 220, 0.10)",
      text: isDark ? "#7DB0F2" : "#0070B3",
      border: isDark ? "rgba(10, 143, 220, 0.45)" : "rgba(10, 143, 220, 0.35)",
      dot: "#0A8FDC",
    },
    secondary: {
      bg: isDark ? "rgba(0, 210, 180, 0.16)" : "rgba(0, 210, 180, 0.12)",
      text: isDark ? "#2DD4BF" : "#0F766E",
      border: isDark ? "rgba(0, 210, 180, 0.40)" : "rgba(0, 210, 180, 0.35)",
      dot: "#00D2B4",
    },
    success: {
      bg: isDark ? "rgba(16, 185, 129, 0.16)" : "#ECFDF5",
      text: isDark ? "#34D399" : "#047857",
      border: isDark ? "rgba(16, 185, 129, 0.38)" : "rgba(167, 243, 208, 0.8)",
      dot: "#10B981",
    },
    warning: {
      bg: isDark ? "rgba(245, 158, 11, 0.16)" : "#FFFBEB",
      text: isDark ? "#FBBF24" : "#B45309",
      border: isDark ? "rgba(245, 158, 11, 0.38)" : "rgba(253, 230, 138, 0.9)",
      dot: "#F59E0B",
    },
    error: {
      bg: isDark ? "rgba(239, 68, 68, 0.16)" : "#FEF2F2",
      text: isDark ? "#F87171" : "#B91C1C",
      border: isDark ? "rgba(239, 68, 68, 0.38)" : "rgba(254, 202, 202, 0.9)",
      dot: "#EF4444",
    },
    info: {
      bg: isDark ? "rgba(59, 130, 246, 0.16)" : "#EFF6FF",
      text: isDark ? "#60A5FA" : "#1D4ED8",
      border: isDark ? "rgba(59, 130, 246, 0.38)" : "#93C5FD",
      dot: "#3B82F6",
    },
    neutral: {
      bg: isDark ? UI_COLORS.raised : "#F1F5F9",
      text: isDark ? UI_COLORS.textSecondary : "#475569",
      border: isDark ? UI_COLORS.border : "#E2E8F0",
      dot: isDark ? UI_COLORS.textMuted : "#64748B",
    },
  };

  const current = colorMap[color] || colorMap.primary;
  const usePill = pill || dot;

  return (
    <Chip
      label={
        dot ? (
          <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
            <Box
              component="span"
              sx={{
                position: "relative",
                display: "inline-flex",
                width: 8,
                height: 8,
                flexShrink: 0,
              }}
            >
              {pulse && (
                <Box
                  component="span"
                  className="animate-status-ping"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "9999px",
                    bgcolor: current.dot,
                  }}
                />
              )}
              <Box
                component="span"
                sx={{
                  position: "relative",
                  width: 8,
                  height: 8,
                  borderRadius: "9999px",
                  bgcolor: current.dot,
                }}
              />
            </Box>
            {label}
          </Box>
        ) : (
          label
        )
      }
      icon={icon}
      size={size}
      sx={[
        {
          bgcolor: current.bg,
          color: current.text,
          border: "1px solid",
          borderColor: current.border,
          fontWeight: 600,
          fontSize: size === "small" ? "0.72rem" : "0.78rem",
          height: size === "small" ? 24 : 28,
          borderRadius: usePill ? UI_RADIUS.pill : UI_RADIUS.control,
          fontVariantNumeric: "tabular-nums",
          cursor: "default",
          transition: "background-color 150ms ease, border-color 150ms ease",
          "& .MuiChip-label": {
            px: size === "small" ? 1 : 1.25,
          },
          "& .MuiChip-icon": {
            color: "inherit",
            fontSize: "0.9rem",
            ml: 0.75,
          },
        },
        sx,
      ]}
      {...props}
    />
  );
}
