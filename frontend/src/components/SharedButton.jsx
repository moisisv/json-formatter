"use client";

import React from "react";
import { Button, CircularProgress } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { UI_COLORS, UI_RADIUS } from "../constants/designTokens";

export default function SharedButton({
  children,
  loading = false,
  startIcon,
  disabled,
  variant = "contained",
  color = "primary",
  size = "medium",
  sx = {},
  ...props
}) {
  const sizeStyles = {
    toolbar: {
      height: 32,
      px: 1.5,
      py: 0.5,
      fontSize: "0.875rem",
      minWidth: "auto",
    },
    small: {
      px: 1.75,
      py: 0.625,
      fontSize: "0.75rem",
    },
    medium: {
      px: 2.5,
      py: 1,
      fontSize: "0.875rem",
    },
    large: {
      px: 3.5,
      py: 1.5,
      fontSize: "0.9375rem",
    },
  };

  const getVariantSx = (theme) => {
    const isDark = theme.palette.mode === "dark";

    if (variant === "contained") {
      if (color === "primary") {
        return {
          bgcolor: UI_COLORS.primaryButton,
          color: UI_COLORS.primaryButtonText,
          border: "1px solid",
          borderColor: isDark ? "rgba(125, 176, 242, 0.25)" : "transparent",
          boxShadow: isDark ? "none" : "0 1px 2px 0 rgba(0, 0, 0, 0.08)",
          "&:hover": {
            bgcolor: "#2C59AC",
            boxShadow: isDark
              ? "0 4px 16px rgba(0, 0, 0, 0.4)"
              : "0 2px 6px rgba(53, 104, 196, 0.28)",
          },
        };
      }
      const paletteColor = theme.palette[color]?.main || theme.palette.primary.main;
      return {
        bgcolor: paletteColor,
        color: "#FFFFFF",
        boxShadow: isDark ? "none" : "0 1px 2px 0 rgba(0, 0, 0, 0.08)",
        "&:hover": {
          bgcolor: theme.palette[color]?.dark || paletteColor,
        },
      };
    }

    if (variant === "outlined") {
      if (color === "inherit" || color === "neutral") {
        return {
          color: isDark ? UI_COLORS.text : "#0F172A",
          borderColor: isDark ? UI_COLORS.border : "rgba(0, 0, 0, 0.16)",
          bgcolor: isDark ? UI_COLORS.surface : "rgba(0, 0, 0, 0.04)",
          boxShadow: "none",
          "&:hover": {
            borderColor: isDark ? "#3E4E65" : "rgba(0, 0, 0, 0.28)",
            bgcolor: isDark ? UI_COLORS.raised : "rgba(0, 0, 0, 0.08)",
          },
        };
      }

      const paletteColor = theme.palette[color]?.main || theme.palette.primary.main;
      return {
        color: isDark && color === "primary" ? "#FFFFFF" : paletteColor,
        borderColor: alpha(paletteColor, isDark ? 0.5 : 0.45),
        bgcolor: alpha(paletteColor, isDark ? 0.16 : 0.08),
        boxShadow: isDark ? "none" : "0 1px 3px rgba(0, 0, 0, 0.06)",
        "&:hover": {
          borderColor: paletteColor,
          bgcolor: alpha(paletteColor, isDark ? 0.26 : 0.15),
          boxShadow: isDark ? "0 4px 14px rgba(0, 0, 0, 0.35)" : "none",
        },
      };
    }

    // Text variant
    const paletteColor =
      color === "inherit" ? theme.palette.text.primary : theme.palette[color]?.main || theme.palette.primary.main;
    return {
      color: paletteColor,
      border: "1px solid transparent",
      bgcolor: "transparent",
      "&:hover": {
        bgcolor: alpha(paletteColor, isDark ? 0.16 : 0.08),
      },
    };
  };

  return (
    <Button
      variant={variant}
      color={color === "neutral" ? "inherit" : color}
      size={size === "toolbar" ? "small" : size}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={15} color="inherit" /> : startIcon}
      sx={[
        {
          textTransform: "none",
          fontWeight: 500,
          borderRadius: UI_RADIUS.control,
          lineHeight: 1.5,
          transition:
            "background-color 75ms ease-out, border-color 75ms ease-out, opacity 75ms ease-out, box-shadow 75ms ease-out, color 75ms ease-out",
          ...(sizeStyles[size] || sizeStyles.medium),
        },
        getVariantSx,
        sx,
      ]}
      {...props}
    >
      {children}
    </Button>
  );
}
