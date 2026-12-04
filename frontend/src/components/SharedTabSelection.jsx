"use client";

import React from "react";
import { Box, Button } from "@mui/material";
import { UI_COLORS, LIGHT_COLORS, UI_RADIUS } from "../constants/designTokens";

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
      role="tablist"
      sx={[
        {
          display: "inline-flex",
          p: "4px",
          gap: "2px",
          borderRadius: UI_RADIUS.control,
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? UI_COLORS.raised : "#F1F5F9",
          border: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark" ? UI_COLORS.border : LIGHT_COLORS.border,
        },
        sx,
      ]}
      {...props}
    >
      {options.map((opt) => {
        const isSelected = opt.value === value;
        return (
          <Button
            key={opt.value}
            role="tab"
            aria-selected={isSelected}
            variant="text"
            onClick={() => onChange(opt.value)}
            startIcon={opt.icon}
            sx={{
              borderRadius: UI_RADIUS.control,
              px: size === "small" ? 1.5 : 2,
              py: size === "small" ? 0.5 : 0.65,
              minHeight: size === "small" ? 28 : 32,
              fontWeight: isSelected ? 600 : 500,
              fontSize: size === "small" ? "0.75rem" : "0.875rem",
              textTransform: "none",
              transition: "background-color 150ms ease, color 150ms ease, box-shadow 150ms ease",
              bgcolor: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? UI_COLORS.surface
                    : "#FFFFFF"
                  : "transparent",
              color: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? "#FFFFFF"
                    : "#0F172A"
                  : theme.palette.mode === "dark"
                  ? UI_COLORS.textSecondary
                  : "#64748B",
              boxShadow: (theme) =>
                isSelected
                  ? theme.palette.mode === "dark"
                    ? "0 1px 2px rgba(0, 0, 0, 0.35)"
                    : "0 1px 2px 0 rgba(0, 0, 0, 0.06)"
                  : "none",
              "& .MuiButton-startIcon": {
                mr: 0.75,
                color: (theme) =>
                  isSelected
                    ? theme.palette.mode === "dark"
                      ? UI_COLORS.interactive
                      : theme.palette.primary.main
                    : "inherit",
              },
              "&:hover": {
                bgcolor: (theme) =>
                  isSelected
                    ? theme.palette.mode === "dark"
                      ? UI_COLORS.surface
                      : "#FFFFFF"
                    : theme.palette.mode === "dark"
                    ? "rgba(255, 255, 255, 0.04)"
                    : "rgba(15, 23, 42, 0.04)",
                color: (theme) =>
                  isSelected
                    ? theme.palette.mode === "dark"
                      ? "#FFFFFF"
                      : "#0F172A"
                    : theme.palette.text.primary,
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
