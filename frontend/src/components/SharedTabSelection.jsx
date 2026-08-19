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
        borderRadius: "8px",
        bgcolor: (theme) =>
          theme.palette.mode === "dark"
            ? "#080c17"
            : "rgba(241, 245, 249, 0.8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid",
        borderColor: (theme) =>
          theme.palette.mode === "dark"
            ? "#1e293b"
            : "rgba(15, 23, 42, 0.08)",
        boxShadow: (theme) =>
          theme.palette.mode === "dark"
            ? "inset 0 1px 2px 0 rgba(0, 0, 0, 0.4)"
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
              borderRadius: "6px",
              px: size === "small" ? 1.75 : 2.25,
              py: size === "small" ? 0.5 : 0.75,
              fontWeight: 600,
              fontSize: size === "small" ? "0.8125rem" : "0.875rem",
              textTransform: "none",
              letterSpacing: "0.01em",
              position: "relative",
              transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
              bgcolor: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? "#141e33"
                    : "#ffffff"
                  : "transparent",
              color: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? "#ffffff"
                    : "#2563eb"
                  : theme.palette.text.secondary,
              border: "1px solid",
              borderColor: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? "rgba(59, 130, 246, 0.4)"
                    : "rgba(37, 99, 235, 0.3)"
                  : "transparent",
              boxShadow: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? "0 2px 8px 0 rgba(0, 0, 0, 0.35), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)"
                    : "0 2px 6px 0 rgba(0, 0, 0, 0.08)"
                  : "none",
              "& .MuiButton-startIcon": {
                mr: 0.85,
                color: isSelected ? "primary.main" : "inherit",
              },
              "&:hover": {
                bgcolor: (theme) =>
                  isSelected
                    ? theme.palette.mode === "dark"
                      ? "#16223b"
                      : "#ffffff"
                    : theme.palette.action.hover,
                color: (theme) =>
                  isSelected ? "#ffffff" : theme.palette.text.primary,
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
