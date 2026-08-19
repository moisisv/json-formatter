"use client";

import React from "react";
import { Button, CircularProgress } from "@mui/material";

export default function SharedButton({
  children,
  loading = false,
  startIcon,
  disabled,
  variant = "contained",
  size = "medium",
  sx = {},
  ...props
}) {
  return (
    <Button
      variant={variant}
      size={size}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : startIcon}
      sx={{
        textTransform: "none",
        fontWeight: 600,
        borderRadius: "8px",
        px: size === "small" ? 2 : size === "large" ? 3.5 : 2.5,
        py: size === "small" ? 0.75 : size === "large" ? 1.25 : 1,
        letterSpacing: "0.01em",
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
