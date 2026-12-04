"use client";

import React, { useState, useMemo } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  Divider,
  Typography,
  IconButton,
  Tooltip,
  InputAdornment,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  DeleteOutline,
  History,
  Search,
  ContentCopy,
  Check,
  Code,
  Close,
} from "@mui/icons-material";
import SharedButton from "./SharedButton";
import SharedDialog from "./SharedDialog";
import SharedTextField from "./SharedTextField";
import SharedChip from "./SharedChip";
import { UI_COLORS, LIGHT_COLORS, UI_RADIUS } from "../constants/designTokens";

export default function HistoryDrawer({
  open,
  onClose,
  history = [],
  onRestore,
  onClearHistory,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const filteredHistory = useMemo(() => {
    if (!searchQuery.trim()) return history;
    const q = searchQuery.toLowerCase();
    return history.filter(
      (entry) =>
        entry.json.toLowerCase().includes(q) ||
        new Date(entry.id).toLocaleString().toLowerCase().includes(q)
    );
  }, [history, searchQuery]);

  const handleCopySnippet = (e, entry) => {
    e.stopPropagation();
    navigator.clipboard.writeText(entry.json).then(() => {
      setCopiedId(entry.id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  return (
    <>
      <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        slotProps={{
          backdrop: {
            sx: {
              backgroundColor: "rgba(0, 0, 0, 0.45)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
            },
          },
        }}
        sx={{
          zIndex: 1200,
          "& .MuiDrawer-paper": {
            width: { xs: "100%", sm: 340 },
            boxSizing: "border-box",
            borderLeft: "1px solid",
            borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
            bgcolor: isDark ? UI_COLORS.sidebar : LIGHT_COLORS.sidebar,
            boxShadow: isDark
              ? "-8px 0 32px rgba(0, 0, 0, 0.5)"
              : "-8px 0 24px rgba(0, 0, 0, 0.08)",
            display: "flex",
            flexDirection: "column",
            overflowX: "hidden",
          },
        }}
      >
        {/* Drawer Header */}
        <Box
          sx={{
            px: 2.5,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid",
            borderColor: "divider",
            flexShrink: 0,
          }}
        >
          <Box display="flex" alignItems="center" gap={1.25}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 30,
                height: 30,
                borderRadius: UI_RADIUS.control,
                bgcolor: alpha(theme.palette.primary.main, 0.14),
                color: isDark ? UI_COLORS.interactive : "primary.main",
                border: "1px solid",
                borderColor: alpha(theme.palette.primary.main, 0.3),
              }}
            >
              <History sx={{ fontSize: 17 }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 600, fontSize: "0.95rem" }}>
              Format History
            </Typography>
            {history.length > 0 && (
              <SharedChip
                label={history.length}
                size="small"
                color="primary"
                pill
              />
            )}
          </Box>

          <IconButton
            size="small"
            onClick={onClose}
            aria-label="Close history drawer"
            sx={{
              width: 32,
              height: 32,
              borderRadius: UI_RADIUS.control,
              color: "text.secondary",
              "&:hover": {
                bgcolor: isDark ? UI_COLORS.raised : "#F1F5F9",
                color: "text.primary",
              },
            }}
          >
            <Close sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>

        {/* Search & Clear Controls */}
        {history.length > 0 && (
          <Box
            sx={{
              px: 2,
              py: 1.5,
              borderBottom: "1px solid",
              borderColor: "divider",
              display: "flex",
              flexDirection: "column",
              gap: 1.25,
              flexShrink: 0,
            }}
          >
            <SharedTextField
              placeholder="Filter snapshots..."
              size="small"
              margin="none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ fontSize: 16, color: "text.disabled" }} />
                  </InputAdornment>
                ),
                endAdornment: searchQuery ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearchQuery("")}>
                      <Close sx={{ fontSize: 15 }} />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: "0.8125rem",
                  height: 36,
                },
              }}
            />

            <SharedButton
              variant="outlined"
              color="error"
              size="small"
              fullWidth
              startIcon={<DeleteOutline sx={{ fontSize: 16 }} />}
              onClick={() => setClearDialogOpen(true)}
            >
              Clear All ({history.length})
            </SharedButton>
          </Box>
        )}

        {/* History List */}
        <Box
          className="custom-scrollbar"
          sx={{
            flex: 1,
            overflowY: "auto",
            p: 1.5,
          }}
        >
          <List dense sx={{ p: 0, display: "flex", flexDirection: "column", gap: 1 }}>
            {filteredHistory.map((entry) => (
              <ListItem key={entry.id} disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  onClick={() => onRestore(entry.json)}
                  sx={{
                    p: 1.5,
                    borderRadius: UI_RADIUS.surface,
                    border: "1px solid",
                    borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
                    bgcolor: isDark ? UI_COLORS.surface : "#FFFFFF",
                    transition: "background-color 150ms ease, border-color 150ms ease",
                    "&:hover": {
                      bgcolor: isDark ? UI_COLORS.raised : "#F8FAFC",
                      borderColor: isDark ? "#43556E" : "#CBD5E1",
                      "& .item-actions": {
                        opacity: 1,
                      },
                    },
                  }}
                >
                  <Box sx={{ width: "100%", minWidth: 0 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 0.75,
                      }}
                    >
                      <Typography
                        variant="caption"
                        className="tabular-nums"
                        sx={{
                          fontWeight: 600,
                          color: "text.primary",
                          fontSize: "0.75rem",
                        }}
                      >
                        {new Date(entry.id).toLocaleString(undefined, {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Typography>

                      <Box
                        className="item-actions"
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          opacity: 0.7,
                          transition: "opacity 150ms ease",
                        }}
                      >
                        <Tooltip title="Copy JSON snippet" placement="top">
                          <IconButton
                            size="small"
                            onClick={(e) => handleCopySnippet(e, entry)}
                            sx={{
                              p: 0.4,
                              borderRadius: UI_RADIUS.control,
                            }}
                          >
                            {copiedId === entry.id ? (
                              <Check sx={{ fontSize: 14, color: "success.main" }} />
                            ) : (
                              <ContentCopy sx={{ fontSize: 14 }} />
                            )}
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>

                    <Typography
                      variant="caption"
                      className="font-mono"
                      sx={{
                        color: "text.secondary",
                        fontSize: "0.72rem",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        display: "block",
                        bgcolor: isDark ? UI_COLORS.input : "#F8FAFC",
                        px: 1,
                        py: 0.625,
                        borderRadius: UI_RADIUS.control,
                        border: "1px solid",
                        borderColor: isDark ? UI_COLORS.border : "#E2E8F0",
                      }}
                    >
                      {entry.json.replace(/\s+/g, " ").substring(0, 48)}
                      {entry.json.length > 48 ? "..." : ""}
                    </Typography>
                  </Box>
                </ListItemButton>
              </ListItem>
            ))}

            {filteredHistory.length === 0 && (
              <Box
                sx={{
                  py: 6,
                  px: 3,
                  textAlign: "center",
                  color: "text.disabled",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1.25,
                }}
              >
                <Code sx={{ fontSize: 32, opacity: 0.45 }} />
                <Typography variant="body2" sx={{ fontWeight: 500, color: "text.secondary" }}>
                  {searchQuery ? "No matching snapshots" : "No format history yet"}
                </Typography>
                <Typography variant="caption" color="text.disabled">
                  Formatted JSON payloads are automatically saved locally.
                </Typography>
              </Box>
            )}
          </List>
        </Box>
      </Drawer>

      <SharedDialog
        open={clearDialogOpen}
        title="Clear Format History?"
        content="Are you sure you want to permanently remove all saved JSON snapshots from local storage? This action cannot be undone."
        confirmText="Clear All History"
        confirmColor="error"
        onClose={() => setClearDialogOpen(false)}
        onConfirm={() => {
          onClearHistory();
          setClearDialogOpen(false);
        }}
      />
    </>
  );
}
