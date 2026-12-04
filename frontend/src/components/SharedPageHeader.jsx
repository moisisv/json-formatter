"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

export default function SharedPageHeader({
  title,
  description,
  icon,
  actions,
  sx = {},
}) {
  return (
    <Box
      className="animate-slide-down-in"
      sx={[
        {
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: 1.5,
          mb: 2.5,
        },
        sx,
      ]}
    >
      <Box>
        <Box display="flex" alignItems="center" gap={1.25}>
          {icon && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                color: "primary.main",
                "& .MuiSvgIcon-root": { fontSize: 22 },
              }}
            >
              {icon}
            </Box>
          )}
          <Typography
            variant="h2"
            sx={{
              fontSize: "1.25rem",
              fontWeight: 600,
              lineHeight: 1.35,
              letterSpacing: "-0.02em",
              color: "text.primary",
            }}
          >
            {title}
          </Typography>
        </Box>
        {description && (
          <Typography
            variant="body2"
            sx={{
              mt: 0.5,
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "text.secondary",
            }}
          >
            {description}
          </Typography>
        )}
      </Box>

      {actions && (
        <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
          {actions}
        </Box>
      )}
    </Box>
  );
}
