"use client";

import React from "react";
import {
  Box,
  Drawer,
  Typography,
  Tooltip,
  Divider,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { ChevronLeft, ChevronRight, History } from "@mui/icons-material";
import { TOOL_GROUPS } from "../constants/toolsNav";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

export const SIDEBAR_WIDTH_EXPANDED = 240;
export const SIDEBAR_WIDTH_COLLAPSED = 64;

function SidebarContent({
  activeTab,
  onSelectTab,
  collapsed,
  isMobile = false,
  onCloseMobile,
  onOpenHistory,
  historyCount = 0,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const showLabels = isMobile || !collapsed;

  const handleSelect = (index) => {
    onSelectTab(index);
    if (isMobile && onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        py: 2,
        px: 1,
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      {/* Navigation Groups */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
        {TOOL_GROUPS.map((group) => (
          <Box key={group.id}>
            {showLabels ? (
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  px: 1.5,
                  mb: 0.75,
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: isDark ? UI_COLORS.textMuted : LIGHT_COLORS.textMuted,
                  fontFamily: FONT_FAMILIES.nav,
                }}
              >
                {group.label}
              </Typography>
            ) : (
              <Divider sx={{ mx: 1, mb: 0.75 }} />
            )}

            <Box component="nav" aria-label={group.label} sx={{ display: "flex", flexDirection: "column", gap: 0.35 }}>
              {group.items.map((item) => {
                const isActive = activeTab === item.index;

                const button = (
                  <Box
                    key={item.id}
                    component="button"
                    type="button"
                    onClick={() => handleSelect(item.index)}
                    aria-current={isActive ? "page" : undefined}
                    sx={{
                      width: "100%",
                      height: 38,
                      px: showLabels ? 1.5 : 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: showLabels ? "flex-start" : "center",
                      gap: 1.25,
                      borderRadius: UI_RADIUS.control,
                      border: "none",
                      cursor: "pointer",
                      fontFamily: FONT_FAMILIES.nav,
                      fontSize: "0.875rem",
                      fontWeight: isActive ? 500 : 400,
                      textAlign: "left",
                      whiteSpace: "nowrap",
                      transition: "background-color 150ms ease, color 150ms ease",
                      bgcolor: isActive
                        ? isDark
                          ? UI_COLORS.raised
                          : LIGHT_COLORS.sidebarActiveBg
                        : "transparent",
                      color: isActive
                        ? isDark
                          ? UI_COLORS.text
                          : LIGHT_COLORS.sidebarActiveText
                        : isDark
                        ? UI_COLORS.textSecondary
                        : LIGHT_COLORS.sidebarText,
                      "&:hover": {
                        bgcolor: isActive
                          ? isDark
                            ? UI_COLORS.raised
                            : LIGHT_COLORS.sidebarActiveBg
                          : isDark
                          ? UI_COLORS.surface
                          : "#F1F5F9",
                        color: isActive
                          ? isDark
                            ? UI_COLORS.text
                            : LIGHT_COLORS.sidebarActiveText
                          : isDark
                          ? UI_COLORS.text
                          : LIGHT_COLORS.text,
                      },
                      "&:focus-visible": {
                        outline: "2px solid #0A8FDC",
                        outlineOffset: "-2px",
                      },
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 19,
                        flexShrink: 0,
                        color: isActive
                          ? isDark
                            ? UI_COLORS.interactive
                            : LIGHT_COLORS.sidebarActiveText
                          : isDark
                          ? UI_COLORS.textMuted
                          : LIGHT_COLORS.textSecondary,
                        "& .MuiSvgIcon-root": {
                          fontSize: 19,
                        },
                      }}
                    >
                      {item.icon}
                    </Box>

                    {showLabels && (
                      <Box
                        component="span"
                        sx={{
                          flex: 1,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.label}
                      </Box>
                    )}
                  </Box>
                );

                return showLabels ? (
                  button
                ) : (
                  <Tooltip key={item.id} title={item.label} placement="right">
                    {button}
                  </Tooltip>
                );
              })}
            </Box>
          </Box>
        ))}
      </Box>

      {/* Bottom History Trigger */}
      <Box sx={{ pt: 1.5, borderTop: "1px solid", borderColor: "divider" }}>
        <Tooltip title={showLabels ? "" : `History (${historyCount})`} placement="right">
          <Box
            component="button"
            type="button"
            onClick={() => {
              onOpenHistory();
              if (isMobile && onCloseMobile) onCloseMobile();
            }}
            sx={{
              width: "100%",
              height: 38,
              px: showLabels ? 1.5 : 0,
              display: "flex",
              alignItems: "center",
              justifyContent: showLabels ? "space-between" : "center",
              borderRadius: UI_RADIUS.control,
              border: "none",
              cursor: "pointer",
              fontFamily: FONT_FAMILIES.nav,
              fontSize: "0.875rem",
              fontWeight: 400,
              bgcolor: "transparent",
              color: isDark ? UI_COLORS.textSecondary : LIGHT_COLORS.sidebarText,
              transition: "background-color 150ms ease, color 150ms ease",
              "&:hover": {
                bgcolor: isDark ? UI_COLORS.surface : "#F1F5F9",
                color: isDark ? UI_COLORS.text : LIGHT_COLORS.text,
              },
            }}
          >
            <Box display="flex" alignItems="center" gap={1.25}>
              <History
                sx={{
                  fontSize: 19,
                  color: isDark ? UI_COLORS.textMuted : LIGHT_COLORS.textSecondary,
                }}
              />
              {showLabels && <span>Format History</span>}
            </Box>
            {showLabels && historyCount > 0 && (
              <Box
                component="span"
                className="tabular-nums"
                sx={{
                  px: 0.75,
                  py: 0.1,
                  borderRadius: "9999px",
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  bgcolor: isDark ? UI_COLORS.raised : "#F1F5F9",
                  color: isDark ? UI_COLORS.textSecondary : "#475569",
                }}
              >
                {historyCount}
              </Box>
            )}
          </Box>
        </Tooltip>
      </Box>
    </Box>
  );
}

export default function AppSidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenHistory,
  historyCount = 0,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const currentWidth = collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED;

  return (
    <>
      {/* Desktop Persistent Sidebar Rail */}
      <Box
        component="aside"
        sx={{
          display: { xs: "none", md: "block" },
          position: "fixed",
          top: 64,
          left: 0,
          zIndex: 900,
          width: currentWidth,
          height: "calc(100vh - 64px)",
          bgcolor: isDark ? UI_COLORS.sidebar : LIGHT_COLORS.sidebar,
          borderRight: "1px solid",
          borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
          transition: "width 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <SidebarContent
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          collapsed={collapsed}
          onOpenHistory={onOpenHistory}
          historyCount={historyCount}
        />

        {/* Circular Collapse Toggle (§6.1) */}
        <Tooltip title={collapsed ? "Expand sidebar" : "Collapse sidebar"} placement="right">
          <Box
            component="button"
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            sx={{
              position: "absolute",
              right: -14,
              top: 24,
              width: 28,
              height: 28,
              borderRadius: "9999px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              bgcolor: isDark ? UI_COLORS.surface : "#FFFFFF",
              color: isDark ? UI_COLORS.textSecondary : "#475569",
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
              boxShadow: isDark
                ? "0 2px 6px rgba(0, 0, 0, 0.45)"
                : "0 1px 3px rgba(0, 0, 0, 0.12)",
              transition: "background-color 150ms ease, color 150ms ease, border-color 150ms ease",
              "&:hover": {
                bgcolor: isDark ? UI_COLORS.raised : "#F8FAFC",
                color: "text.primary",
                borderColor: isDark ? UI_COLORS.interactive : "#0A8FDC",
              },
            }}
          >
            {collapsed ? (
              <ChevronRight sx={{ fontSize: 16 }} />
            ) : (
              <ChevronLeft sx={{ fontSize: 16 }} />
            )}
          </Box>
        </Tooltip>
      </Box>

      {/* Mobile Slide-Over Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onCloseMobile}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          zIndex: 1100,
          "& .MuiDrawer-paper": {
            width: SIDEBAR_WIDTH_EXPANDED,
            bgcolor: isDark ? UI_COLORS.sidebar : LIGHT_COLORS.sidebar,
            borderRight: "1px solid",
            borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
          },
        }}
      >
        <Box
          sx={{
            height: 64,
            px: 2,
            display: "flex",
            alignItems: "center",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 700, letterSpacing: "0.04em" }}>
            DEVSUITE TOOLKIT
          </Typography>
        </Box>
        <SidebarContent
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          collapsed={false}
          isMobile
          onCloseMobile={onCloseMobile}
          onOpenHistory={onOpenHistory}
          historyCount={historyCount}
        />
      </Drawer>
    </>
  );
}
