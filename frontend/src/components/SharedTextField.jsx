"use client";

import React from "react";
import { TextField } from "@mui/material";
import { UI_COLORS, LIGHT_COLORS, UI_RADIUS } from "../constants/designTokens";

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
      sx={[
        {
          "& .MuiOutlinedInput-root": {
            borderRadius: UI_RADIUS.control,
            transition: "border-color 150ms ease, box-shadow 150ms ease",
            bgcolor: (theme) =>
              theme.palette.mode === "dark" ? UI_COLORS.input : LIGHT_COLORS.input,
          },
          "& .MuiInputLabel-root": {
            fontSize: "0.875rem",
            fontWeight: 500,
          },
          "& .MuiOutlinedInput-input": {
            fontSize: "0.875rem",
          },
        },
        sx,
      ]}
    />
  );
}
