"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { Box, Modal, Typography, InputBase } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  Search,
  Brightness4,
  Brightness7,
  History,
  Restore,
  KeyboardReturn,
} from "@mui/icons-material";
import { ALL_TOOLS } from "../constants/toolsNav";
import { UI_COLORS, LIGHT_COLORS, UI_RADIUS } from "../constants/designTokens";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "tools", label: "Tools" },
  { id: "actions", label: "Actions" },
  { id: "history", label: "History" },
];

export default function CommandPalette({
  open,
  onClose,
  onSelectTab,
  onToggleTheme,
  onOpenHistory,
  history = [],
  onRestoreHistory,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCategory("all");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const results = [];

    if (category === "all" || category === "tools") {
      ALL_TOOLS.forEach((tool) => {
        const match =
          !q ||
          tool.label.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.groupLabel.toLowerCase().includes(q) ||
          tool.keywords.some((k) => k.includes(q));
        if (match) {
          results.push({
            id: `tool-${tool.id}`,
            category: "Tools",
            title: tool.label,
            subtitle: tool.description,
            icon: tool.icon,
            action: () => {
              onSelectTab(tool.index);
              onClose();
            },
          });
        }
      });
    }

    if (category === "all" || category === "actions") {
      const actions = [
        {
          id: "action-theme",
          category: "Actions",
          title: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
          subtitle: "Toggle between Steel Blue Dark and Slate Light themes",
          icon: isDark ? <Brightness7 /> : <Brightness4 />,
          action: () => {
            onToggleTheme();
            onClose();
          },
        },
        {
          id: "action-history",
          category: "Actions",
          title: "Open Format History Drawer",
          subtitle: `Browse ${history.length} saved local JSON snapshots`,
          icon: <History />,
          action: () => {
            onClose();
            onOpenHistory();
          },
        },
      ];

      actions.forEach((act) => {
        if (
          !q ||
          act.title.toLowerCase().includes(q) ||
          act.subtitle.toLowerCase().includes(q)
        ) {
          results.push(act);
        }
      });
    }

    if (category === "all" || category === "history") {
      history.slice(0, 8).forEach((entry) => {
        const snippet = entry.json.replace(/\s+/g, " ").slice(0, 68);
        if (!q || entry.json.toLowerCase().includes(q)) {
          results.push({
            id: `history-${entry.id}`,
            category: "History",
            title: snippet + (entry.json.length > 68 ? "..." : ""),
            subtitle: `Restored from ${new Date(entry.id).toLocaleString()}`,
            icon: <Restore />,
            mono: true,
            action: () => {
              onRestoreHistory(entry.json);
              onClose();
            },
          });
        }
      });
    }

    return results;
  }, [query, category, isDark, history, onSelectTab, onToggleTheme, onOpenHistory, onRestoreHistory, onClose]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, category]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        items.length ? (prev - 1 + items.length) % items.length : 0
      );
    } else if (e.key === "Enter" && items[selectedIndex]) {
      e.preventDefault();
      items[selectedIndex].action();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="command-palette-title"
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
          },
        },
      }}
    >
      <Box
        onKeyDown={handleKeyDown}
        sx={{
          position: "fixed",
          top: { xs: "8%", sm: "12%" },
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100% - 24px)",
          maxWidth: 640,
          borderRadius: UI_RADIUS.surface,
          bgcolor: isDark ? "rgba(24, 32, 43, 0.95)" : "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid",
          borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.55)",
          overflow: "hidden",
          outline: "none",
        }}
      >
        {/* Inset Search Input */}
        <Box
          sx={{
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Search sx={{ fontSize: 19, color: "text.disabled" }} />
          <InputBase
            inputRef={inputRef}
            id="command-palette-title"
            fullWidth
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a tool, toggle theme, or restore JSON history..."
            sx={{
              fontSize: "0.9375rem",
              color: "text.primary",
              "& input::placeholder": {
                color: "text.disabled",
                opacity: 1,
              },
            }}
          />
          <Box
            component="kbd"
            sx={{
              px: 0.75,
              py: 0.25,
              borderRadius: "4px",
              fontSize: "0.6875rem",
              fontWeight: 600,
              bgcolor: isDark ? UI_COLORS.raised : "#F1F5F9",
              color: "text.secondary",
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : "#E2E8F0",
            }}
          >
            ESC
          </Box>
        </Box>

        {/* Category Filter Pills */}
        <Box
          sx={{
            px: 2,
            py: 1,
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: isDark ? "rgba(15, 20, 27, 0.45)" : "rgba(248, 250, 252, 0.75)",
          }}
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <Box
                key={cat.id}
                component="button"
                type="button"
                onClick={() => setCategory(cat.id)}
                sx={{
                  px: 1.25,
                  py: 0.4,
                  borderRadius: UI_RADIUS.control,
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  border: "1px solid",
                  borderColor: active
                    ? "rgba(10, 143, 220, 0.45)"
                    : "transparent",
                  bgcolor: active
                    ? isDark
                      ? "rgba(10, 143, 220, 0.18)"
                      : "rgba(10, 143, 220, 0.10)"
                    : "transparent",
                  color: active
                    ? isDark
                      ? UI_COLORS.interactive
                      : "#0070B3"
                    : "text.secondary",
                  transition: "background-color 150ms ease, color 150ms ease",
                  "&:hover": {
                    color: "text.primary",
                    bgcolor: active
                      ? undefined
                      : isDark
                      ? "rgba(255, 255, 255, 0.05)"
                      : "rgba(15, 23, 42, 0.04)",
                  },
                }}
              >
                {cat.label}
              </Box>
            );
          })}
        </Box>

        {/* Scrollable Result Rows */}
        <Box
          sx={{
            maxHeight: 360,
            overflowY: "auto",
            p: 1,
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          {items.length === 0 ? (
            <Box sx={{ py: 5, textAlign: "center" }}>
              <Typography variant="body2" color="text.secondary">
                No matching tools, actions, or history snapshots found.
              </Typography>
            </Box>
          ) : (
            items.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <Box
                  key={item.id}
                  component="button"
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  sx={{
                    width: "100%",
                    px: 1.5,
                    py: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
                    borderRadius: UI_RADIUS.control,
                    border: "1px solid",
                    borderColor: isSelected
                      ? "rgba(10, 143, 220, 0.4)"
                      : "transparent",
                    bgcolor: isSelected
                      ? isDark
                        ? "rgba(10, 143, 220, 0.18)"
                        : "rgba(10, 143, 220, 0.10)"
                      : "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "inherit",
                    transition: "background-color 100ms ease, border-color 100ms ease",
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1.5} sx={{ minWidth: 0, flex: 1 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 30,
                        height: 30,
                        borderRadius: UI_RADIUS.control,
                        flexShrink: 0,
                        bgcolor: isSelected
                          ? "rgba(10, 143, 220, 0.18)"
                          : isDark
                          ? UI_COLORS.raised
                          : "#F1F5F9",
                        color: isSelected
                          ? isDark
                            ? UI_COLORS.interactive
                            : "#0A8FDC"
                          : "text.secondary",
                        "& .MuiSvgIcon-root": { fontSize: 17 },
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography
                        className={item.mono ? "font-mono" : undefined}
                        sx={{
                          fontSize: item.mono ? "0.8125rem" : "0.875rem",
                          fontWeight: 500,
                          color: "text.primary",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          color: "text.secondary",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.subtitle}
                      </Typography>
                    </Box>
                  </Box>

                  <Box display="flex" alignItems="center" gap={1} sx={{ flexShrink: 0 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: "0.6875rem",
                        fontWeight: 600,
                        color: "text.disabled",
                      }}
                    >
                      {item.category}
                    </Typography>
                    {isSelected && (
                      <KeyboardReturn sx={{ fontSize: 14, color: "primary.main" }} />
                    )}
                  </Box>
                </Box>
              );
            })
          )}
        </Box>
      </Box>
    </Modal>
  );
}
