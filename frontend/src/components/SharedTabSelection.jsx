"use client";

import React from "react";
import { Box } from "@mui/material";
import { alpha } from "@mui/material/styles";
import SharedButton from "./SharedButton";

export default function SharedTabSelection({ value, onChange, options = [], sx = {}, ...props }) {
  return (
    <Box
      sx={{
        display: "inline-flex",
        p: 0.5,
        borderRadius: "6px",
        bgcolor: (theme) => theme.palette.background.default,
        border: (theme) => `1px solid ${theme.palette.divider}`,
        ...sx,
      }}
      {...props}
    >
      {options.map((opt) => {
        const isSelected = opt.value === value;
        return (
          <SharedButton
            key={opt.value}
            variant="text"
            onClick={() => onChange(opt.value)}
            startIcon={opt.icon}
            sx={{
              borderRadius: "4px",
              px: 3,
              py: 1,
              fontWeight: 600,
              bgcolor: (theme) =>
                isSelected ? alpha(theme.palette.primary.main, 0.15) : "transparent",
              color: (theme) =>
                isSelected ? theme.palette.primary.main : theme.palette.text.secondary,
              border: (theme) =>
                isSelected
                  ? `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
                  : "1px solid transparent",
              "& .MuiButton-startIcon": {
                mr: 1,
              },
              "&:hover": {
                bgcolor: (theme) =>
                  isSelected
                    ? alpha(theme.palette.primary.main, 0.22)
                    : theme.palette.action.hover,
                color: (theme) =>
                  isSelected ? theme.palette.primary.main : theme.palette.text.primary,
              },
            }}
          >
            {opt.label}
          </SharedButton>
        );
      })}
    </Box>
  );
}
