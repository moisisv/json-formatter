"use client";

import React from "react";
import { Paper } from "@mui/material";
import { UI_COLORS, LIGHT_COLORS, UI_RADIUS } from "../constants/designTokens";

export default function SharedCard({
  children,
  sx = {},
  variant = "surface", // 'surface' (8px) | 'panel' (12px)
  hoverEffect = false,
  ...props
}) {
  const isPanel = variant === "panel";

  return (
    <Paper
      elevation={0}
      sx={[
        {
          p: { xs: 2, sm: 3 },
          borderRadius: isPanel ? UI_RADIUS.panel : UI_RADIUS.surface,
          position: "relative",
          border: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark" ? UI_COLORS.border : LIGHT_COLORS.borderSubtle,
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? isPanel
                ? "rgba(24, 32, 43, 0.55)"
                : UI_COLORS.surface
              : LIGHT_COLORS.surface,
          boxShadow: (theme) =>
            theme.palette.mode === "dark" ? "none" : "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
          transition: "border-color 150ms ease, background-color 150ms ease",
          ...(hoverEffect && {
            "&:hover": {
              borderColor: (theme) =>
                theme.palette.mode === "dark" ? "#3D4E65" : "#CBD5E1",
            },
          }),
        },
        sx,
      ]}
      {...props}
    >
      {children}
    </Paper>
  );
}
