"use client";

import React from "react";
import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  Menu as MenuIcon,
  Search,
  History,
  Brightness4,
  Brightness7,
} from "@mui/icons-material";
import SharedChip from "./SharedChip";
import { UI_COLORS, LIGHT_COLORS, UI_RADIUS } from "../constants/designTokens";

function BrandMark({ isDark }) {
  const strokeColor = isDark ? "#FFFFFF" : "#111111";
  return (
    <Box display="flex" alignItems="center" gap={1.25} sx={{ userSelect: "none" }}>
      <svg
        width="28"
        height="24"
        viewBox="-4 -4 132 108"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Geometric chevron inspired by AnoSys wordmark */}
        <path
          d="M10 96L58 6H70L118 96H95L64 34L33 96H10Z"
          fill={strokeColor}
        />
        {/* Signature floating crimson triangle */}
        <path d="M64 56L80 88H48L64 56Z" fill="#E5192A" />
      </svg>

      <Box display="flex" alignItems="baseline" gap={0.75}>
        <Typography
          component="span"
          sx={{
            fontWeight: 700,
            fontSize: "1.05rem",
            letterSpacing: "0.04em",
            color: strokeColor,
            lineHeight: 1,
          }}
        >
          DEVSUITE
        </Typography>
        <Typography
          component="span"
          sx={{
            display: { xs: "none", sm: "inline" },
            fontWeight: 600,
            fontSize: "0.72rem",
            letterSpacing: "0.1em",
            color: isDark ? UI_COLORS.interactive : "#0A8FDC",
            textTransform: "uppercase",
          }}
        >
          Toolkit
        </Typography>
      </Box>
    </Box>
  );
}

export default function AppHeader({
  onOpenMobileSidebar,
  onOpenCommandPalette,
  onOpenHistory,
  historyCount = 0,
  onToggleTheme,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      component="header"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 64,
        px: { xs: 1.5, sm: 2.5 },
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        bgcolor: isDark ? "rgba(15, 20, 27, 0.85)" : "rgba(255, 255, 255, 0.88)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid",
        borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
      }}
    >
      {/* Left: Mobile Drawer Toggle + Brand Mark */}
      <Box display="flex" alignItems="center" gap={1.25}>
        <IconButton
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          size="small"
          sx={{
            display: { xs: "inline-flex", md: "none" },
            width: 34,
            height: 34,
            borderRadius: UI_RADIUS.control,
            border: "1px solid",
            borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
            color: "text.primary",
          }}
        >
          <MenuIcon sx={{ fontSize: 18 }} />
        </IconButton>

        <BrandMark isDark={isDark} />
      </Box>

      {/* Center: Command Palette Trigger */}
      <Box
        component="button"
        type="button"
        onClick={onOpenCommandPalette}
        aria-label="Open command palette (Ctrl+K)"
        sx={{
          flex: { xs: "0 1 auto", sm: "1 1 320px" },
          minWidth: { xs: "auto", sm: 260 },
          maxWidth: 420,
          height: 36,
          px: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          borderRadius: UI_RADIUS.control,
          border: "1px solid",
          borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
          bgcolor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(241, 245, 249, 0.9)",
          color: isDark ? UI_COLORS.textSecondary : LIGHT_COLORS.textSecondary,
          cursor: "pointer",
          fontFamily: "inherit",
          fontSize: "0.875rem",
          fontWeight: 500,
          transition: "background-color 150ms ease, border-color 150ms ease, color 150ms ease",
          "&:hover": {
            bgcolor: isDark ? UI_COLORS.raised : "#FFFFFF",
            borderColor: isDark ? "#43556E" : "#CBD5E1",
            color: "text.primary",
          },
          "&:focus-visible": {
            outline: "2px solid #0A8FDC",
            outlineOffset: "2px",
          },
        }}
      >
        <Box display="flex" alignItems="center" gap={1} sx={{ overflow: "hidden" }}>
          <Search sx={{ fontSize: 16, color: "text.disabled", flexShrink: 0 }} />
          <Typography
            component="span"
            sx={{
              display: { xs: "none", sm: "block" },
              fontSize: "0.8125rem",
              fontWeight: 500,
              color: "inherit",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Search tools, actions, history...
          </Typography>
        </Box>

        <Box
          component="kbd"
          sx={{
            display: { xs: "none", sm: "inline-flex" },
            alignItems: "center",
            px: 0.75,
            py: 0.2,
            borderRadius: "4px",
            fontSize: "0.6875rem",
            fontWeight: 600,
            fontFamily: "inherit",
            lineHeight: 1.2,
            bgcolor: isDark ? UI_COLORS.surface : "#FFFFFF",
            color: isDark ? UI_COLORS.textSecondary : "#64748B",
            border: "1px solid",
            borderColor: isDark ? UI_COLORS.border : "#E2E8F0",
            flexShrink: 0,
          }}
        >
          Ctrl K
        </Box>
      </Box>

      {/* Right Utilities */}
      <Box display="flex" alignItems="center" gap={1}>
        <Box sx={{ display: { xs: "none", lg: "block" }, mr: 0.5 }}>
          <SharedChip label="System Active" color="success" dot pulse size="small" />
        </Box>

        <Tooltip title="JSON Format History">
          <Box
            component="button"
            type="button"
            onClick={onOpenHistory}
            aria-label="Open format history"
            sx={{
              height: 32,
              px: 1.25,
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              borderRadius: UI_RADIUS.control,
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
              bgcolor: isDark ? UI_COLORS.surface : "#FFFFFF",
              color: "text.primary",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: "0.8125rem",
              fontWeight: 500,
              transition: "background-color 75ms ease-out, border-color 75ms ease-out",
              "&:hover": {
                bgcolor: isDark ? UI_COLORS.raised : "#F8FAFC",
                borderColor: isDark ? "#43556E" : "#CBD5E1",
              },
            }}
          >
            <History sx={{ fontSize: 16, color: isDark ? UI_COLORS.interactive : "primary.main" }} />
            <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
              History
            </Box>
            {historyCount > 0 && (
              <Box
                component="span"
                className="tabular-nums"
                sx={{
                  px: 0.75,
                  py: 0.1,
                  borderRadius: "9999px",
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  bgcolor: isDark ? "rgba(10, 143, 220, 0.22)" : "rgba(10, 143, 220, 0.12)",
                  color: isDark ? UI_COLORS.interactive : "#0070B3",
                }}
              >
                {historyCount}
              </Box>
            )}
          </Box>
        </Tooltip>

        <Tooltip title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          <IconButton
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            sx={{
              width: 32,
              height: 32,
              p: 0,
              borderRadius: UI_RADIUS.control,
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
              bgcolor: isDark ? UI_COLORS.surface : "#FFFFFF",
              transition: "background-color 75ms ease-out, border-color 75ms ease-out",
              "&:hover": {
                bgcolor: isDark ? UI_COLORS.raised : "#F1F5F9",
                borderColor: isDark ? "#43556E" : "#CBD5E1",
              },
            }}
          >
            {isDark ? (
              <Brightness7 sx={{ color: "#F59E0B", fontSize: 17 }} />
            ) : (
              <Brightness4 sx={{ color: "#0A8FDC", fontSize: 17 }} />
            )}
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}
