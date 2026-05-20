"use client";

import React from "react";
import { Paper } from "@mui/material";
import { alpha } from "@mui/material/styles";

export default function SharedCard({ children, sx = {}, ...props }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 1.5,
        border: "1px solid",
        borderColor: (theme) => theme.palette.divider,
        bgcolor: (theme) => theme.palette.background.paper,
        backgroundImage: "none",
        transition: "border-color 0.2s, background-color 0.2s",
        "&:hover": {
          borderColor: (theme) => alpha(theme.palette.primary.main, 0.3),
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Paper>
  );
}
