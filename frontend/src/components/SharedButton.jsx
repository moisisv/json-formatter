"use client";

import React from "react";
import { Button, CircularProgress } from "@mui/material";

export default function SharedButton({ children, loading = false, startIcon, disabled, ...props }) {
  return (
    <Button
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : startIcon}
      sx={{
        textTransform: "none",
        fontWeight: 500,
        ...props.sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
