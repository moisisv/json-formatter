"use client";

import React from "react";
import { Chip, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";

export default function SharedChip({ label, color = "primary", sx = {}, ...props }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const colorMap = {
    primary: theme.palette.primary,
    secondary: theme.palette.secondary,
    success: theme.palette.success,
    error: theme.palette.error,
    warning: theme.palette.warning,
    info: theme.palette.info,
  };

  const paletteColor = colorMap[color] || theme.palette.primary;

  return (
    <Chip
      label={label}
      size="small"
      sx={{
        bgcolor: isDark ? alpha(paletteColor.main, 0.15) : alpha(paletteColor.main, 0.08),
        color: isDark ? paletteColor.light || paletteColor.main : paletteColor.dark || paletteColor.main,
        border: "1px solid",
        borderColor: isDark ? alpha(paletteColor.main, 0.4) : alpha(paletteColor.main, 0.25),
        fontWeight: 700,
        fontSize: "0.72rem",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        height: 24,
        borderRadius: "6px",
        cursor: "default",
        ...sx,
      }}
      {...props}
    />
  );
}
