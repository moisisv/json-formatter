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
      label={
        dot ? (
          <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
            <Box
              component="span"
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: paletteColor.main,
                boxShadow: `0 0 8px ${paletteColor.main}`,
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
        bgcolor: isDark ? alpha(paletteColor.main, 0.14) : alpha(paletteColor.main, 0.08),
        color: isDark ? paletteColor.light || paletteColor.main : paletteColor.dark || paletteColor.main,
        border: "1px solid",
        borderColor: isDark ? alpha(paletteColor.main, 0.35) : alpha(paletteColor.main, 0.25),
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        fontWeight: 600,
        fontSize: size === "small" ? "0.72rem" : "0.8rem",
        letterSpacing: "0.03em",
        height: size === "small" ? 24 : 28,
        borderRadius: "9999px",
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
