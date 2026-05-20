"use client";

import React from "react";
import { TextField } from "@mui/material";

export default function SharedTextField({ ...props }) {
  return (
    <TextField
      fullWidth
      variant="outlined"
      margin="normal"
      {...props}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "6px",
        },
        ...props.sx,
      }}
    />
  );
}
