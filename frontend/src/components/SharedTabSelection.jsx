"use client";

import React from "react";
import { Box, Button } from "@mui/material";
import { alpha } from "@mui/material/styles";

export default function SharedTabSelection({
  value,
  onChange,
  options = [],
  sx = {},
  size = "medium",
  ...props
}) {
  return (
    <Box
      sx={{
        display: "inline-flex",
        p: 0.5,
        borderRadius: "10px",
        bgcolor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(15, 23, 42, 0.6)"
            : "rgba(241, 245, 249, 0.8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid",
        borderColor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(255, 255, 255, 0.08)"
            : "rgba(15, 23, 42, 0.08)",
        boxShadow: (theme) =>
          theme.palette.mode === "dark"
            ? "inset 0 1px 2px 0 rgba(0, 0, 0, 0.3)"
            : "inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        ...sx,
      }}
      {...props}
    >
      {options.map((opt) => {
        const isSelected = opt.value === value;
        return (
          <Button
            key={opt.value}
            variant="text"
            onClick={() => onChange(opt.value)}
            startIcon={opt.icon}
            sx={{
              borderRadius: "8px",
              px: size === "small" ? 2 : 2.5,
              py: size === "small" ? 0.6 : 0.85,
              fontWeight: 600,
              fontSize: size === "small" ? "0.8125rem" : "0.875rem",
              textTransform: "none",
              letterSpacing: "0.01em",
              position: "relative",
              transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
              bgcolor: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? "rgba(56, 189, 248, 0.18)"
                    : "rgba(2, 132, 199, 0.12)"
                  : "transparent",
              color: (theme) =>
                isSelected
                  ? theme.palette.primary.main
                  : theme.palette.text.secondary,
              border: "1px solid",
              borderColor: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? alpha(theme.palette.primary.main, 0.4)
                    : alpha(theme.palette.primary.main, 0.3)
                  : "transparent",
              boxShadow: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? `0 2px 10px 0 ${alpha(theme.palette.primary.main, 0.25)}, inset 0 1px 0 0 rgba(255, 255, 255, 0.15)`
                    : `0 2px 8px 0 ${alpha(theme.palette.primary.main, 0.18)}, inset 0 1px 0 0 rgba(255, 255, 255, 0.8)`
                  : "none",
              "& .MuiButton-startIcon": {
                mr: 1,
                color: "inherit",
              },
              "&:hover": {
                bgcolor: (theme) =>
                  isSelected
                    ? theme.palette.mode === "dark"
                      ? "rgba(56, 189, 248, 0.24)"
                      : "rgba(2, 132, 199, 0.18)"
                    : theme.palette.action.hover,
                color: (theme) =>
                  isSelected ? theme.palette.primary.main : theme.palette.text.primary,
              },
            }}
          >
            {opt.label}
          </Button>
        );
      })}
    </Box>
  );
}
