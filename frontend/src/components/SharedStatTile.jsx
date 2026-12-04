"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { UI_COLORS, LIGHT_COLORS, UI_RADIUS } from "../constants/designTokens";

export default function SharedStatTile({
  label,
  value,
  icon,
  action,
  valueColor = "text.primary",
  mono = true,
  sx = {},
}) {
  return (
    <Box
      sx={[
        {
          p: 2,
          borderRadius: UI_RADIUS.panel,
          border: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark" ? UI_COLORS.border : LIGHT_COLORS.borderSubtle,
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(24, 32, 43, 0.55)"
              : LIGHT_COLORS.surface,
          boxShadow: (theme) =>
            theme.palette.mode === "dark" ? "none" : "0 1px 2px 0 rgba(0, 0, 0, 0.04)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 1,
        },
        sx,
      ]}
    >
      <Box display="flex" alignItems="center" justifyContent="space-between" gap={1}>
        <Box display="flex" alignItems="center" gap={0.75}>
          {icon && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                color: "text.secondary",
                "& .MuiSvgIcon-root": { fontSize: 14 },
              }}
            >
              {icon}
            </Box>
          )}
          <Typography
            variant="caption"
            sx={{
              fontSize: "0.75rem",
              fontWeight: 500,
              color: "text.secondary",
            }}
          >
            {label}
          </Typography>
        </Box>
        {action}
      </Box>

      <Typography
        component="div"
        className={mono ? "font-mono tabular-nums" : "tabular-nums"}
        sx={{
          fontSize: "1.25rem",
          fontWeight: 700,
          lineHeight: 1.15,
          color: valueColor,
          wordBreak: "break-word",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}
