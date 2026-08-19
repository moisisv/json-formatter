"use client";

import React from "react";
import { TextField } from "@mui/material";

export default function SharedTextField({
  fullWidth = true,
  variant = "outlined",
  margin = "normal",
  sx = {},
  ...props
}) {
  return (
    <TextField
      fullWidth={fullWidth}
      variant={variant}
      margin={margin}
      {...props}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px",
          transition: "all 0.2s ease",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "#080c17"
              : "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        },
        "& .MuiInputLabel-root": {
          fontSize: "0.875rem",
          fontWeight: 600,
        },
        "& .MuiOutlinedInput-input": {
          fontSize: "0.9375rem",
          letterSpacing: "0.01em",
        },
        ...sx,
      }}
    />
  );
}
