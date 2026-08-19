"use client";

import React from "react";
import { Paper } from "@mui/material";
import { alpha } from "@mui/material/styles";

export default function SharedCard({
  children,
  sx = {},
  variant = "glass",
  hoverEffect = true,
  ...props
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, sm: 3.5 },
        borderRadius: "14px",
        position: "relative",
        border: "1px solid",
        borderColor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(255, 255, 255, 0.08)"
            : "rgba(15, 23, 42, 0.06)",
        bgcolor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(15, 23, 42, 0.65)"
            : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        boxShadow: (theme) =>
          theme.palette.mode === "dark"
            ? "0 12px 36px 0 rgba(0, 0, 0, 0.35), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)"
            : "0 12px 36px 0 rgba(31, 38, 135, 0.06), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease",
        ...(hoverEffect && {
          "&:hover": {
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? alpha(theme.palette.primary.main, 0.35)
                : alpha(theme.palette.primary.main, 0.25),
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? `0 16px 40px 0 rgba(0, 0, 0, 0.45), 0 0 20px 0 ${alpha(theme.palette.primary.main, 0.12)}, inset 0 1px 0 0 rgba(255, 255, 255, 0.12)`
                : `0 16px 40px 0 rgba(31, 38, 135, 0.1), 0 0 20px 0 ${alpha(theme.palette.primary.main, 0.08)}, inset 0 1px 0 0 rgba(255, 255, 255, 1)`,
          },
        }),
        ...sx,
      }}
      {...props}
    >
      {children}
    </Paper>
  );
}
