"use client";

import React, { useState, useMemo } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Typography,
  IconButton,
  Tooltip,
  InputAdornment,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import {
  ChevronLeft,
  ChevronRight,
  DeleteOutline,
  History,
  Search,
  ContentCopy,
  Check,
  Restore,
  Code,
  Close,
} from "@mui/icons-material";
import SharedButton from "./SharedButton";
import SharedDialog from "./SharedDialog";
import SharedTextField from "./SharedTextField";
import SharedChip from "./SharedChip";

export default function HistoryDrawer({ history = [], onRestore, onClearHistory, onDeleteItem }) {
  const [collapsed, setCollapsed] = useState(false);
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const drawerWidth = collapsed ? 68 : 300;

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
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          transition: "width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            transition: "width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
            borderRight: "1px solid",
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? "#1e293b"
                : "rgba(15, 23, 42, 0.08)",
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(8, 11, 22, 0.96)"
                : "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? "4px 0 24px 0 rgba(0, 0, 0, 0.45)"
                : "4px 0 24px 0 rgba(31, 38, 135, 0.04)",
            display: "flex",
            flexDirection: "column",
            overflowX: "hidden",
            zIndex: 1200,
          },
        }}
      >
        {/* Drawer Header */}
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "space-between",
            height: 64,
            borderBottom: "1px solid",
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? "#1e293b"
                : "rgba(15, 23, 42, 0.06)",
          }}
        >
          {!collapsed && (
            <Box display="flex" alignItems="center" gap={1.25}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  borderRadius: "6px",
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                  color: "primary.main",
                  border: "1px solid",
                  borderColor: (theme) => alpha(theme.palette.primary.main, 0.3),
                }}
              >
                <History fontSize="small" />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "0.95rem" }}>
                History
              </Typography>
              {history.length > 0 && (
                <SharedChip
                  label={history.length}
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: "0.68rem" }}
                />
              )}
            </Box>
          )}

          <Tooltip title={collapsed ? "Expand sidebar" : "Collapse sidebar"} placement="right">
            <IconButton
              size="small"
              onClick={() => setCollapsed(!collapsed)}
              sx={{
                borderRadius: "6px",
                border: "1px solid",
                borderColor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "#1e293b"
                    : "rgba(15, 23, 42, 0.08)",
                bgcolor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "#080c17"
                    : "rgba(15, 23, 42, 0.02)",
                "&:hover": {
                  bgcolor: (theme) => theme.palette.action.hover,
                  borderColor: "primary.main",
                },
              }}
            >
              {collapsed ? <ChevronRight fontSize="small" /> : <ChevronLeft fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>

        {/* Filter Search Field */}
        {!collapsed && history.length > 3 && (
          <Box sx={{ px: 2, pt: 1, pb: 1 }}>
            <SharedTextField
              placeholder="Search history..."
              size="small"
              margin="none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search fontSize="small" sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
                endAdornment: searchQuery ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearchQuery("")}>
                      <Close fontSize="small" />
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
          </Box>
        )}

        {/* Clear History Trigger */}
        {!collapsed && history.length > 0 && (
          <Box sx={{ px: 2, py: 1 }}>
            <SharedButton
              variant="outlined"
              color="error"
              size="small"
              fullWidth
              startIcon={<DeleteOutline />}
              onClick={() => setClearDialogOpen(true)}
              sx={{
                fontSize: "0.75rem",
                py: 0.5,
                borderColor: (theme) => alpha(theme.palette.error.main, 0.35),
                "&:hover": {
                  borderColor: "error.main",
                  bgcolor: (theme) => alpha(theme.palette.error.main, 0.12),
                },
              }}
            >
              Clear All ({history.length})
            </SharedButton>
          </Box>
        )}

        {collapsed && history.length > 0 && (
          <Box sx={{ p: 1, display: "flex", justifyContent: "center" }}>
            <Tooltip title={`Clear ${history.length} entries`} placement="right">
              <IconButton
                color="error"
                onClick={() => setClearDialogOpen(true)}
                size="small"
                sx={{
                  border: "1px solid",
                  borderColor: (theme) => alpha(theme.palette.error.main, 0.25),
                }}
              >
                <DeleteOutline fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}

        <Divider sx={{ opacity: 0.6, my: 1, borderColor: "#1e293b" }} />

        {/* History List */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            p: collapsed ? 0.75 : 1.5,
            "&::-webkit-scrollbar": {
              width: "5px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#1e293b",
              borderRadius: "3px",
            },
          }}
        >
          <List dense sx={{ p: 0, display: "flex", flexDirection: "column", gap: 0.85 }}>
            {filteredHistory.map((entry) => (
              <ListItem key={entry.id} disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  onClick={() => onRestore(entry.json)}
                  sx={{
                    px: collapsed ? 1 : 1.5,
                    py: 1,
                    borderRadius: "6px",
                    border: "1px solid",
                    borderColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? "#1e293b"
                        : "rgba(15, 23, 42, 0.06)",
                    bgcolor: (theme) =>
                      theme.palette.mode === "dark"
                        ? "#0a0e1a"
                        : "rgba(255, 255, 255, 0.6)",
                    backdropFilter: "blur(8px)",
                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      bgcolor: (theme) =>
                        theme.palette.mode === "dark"
                          ? "#141e33"
                          : "rgba(37, 99, 235, 0.08)",
                      borderColor: (theme) =>
                        theme.palette.mode === "dark"
                          ? "rgba(59, 130, 246, 0.4)"
                          : "rgba(37, 99, 235, 0.3)",
                      transform: "translateY(-1px)",
                      boxShadow: (theme) =>
                        `0 4px 12px 0 rgba(0, 0, 0, 0.35)`,
                      "& .item-actions": {
                        opacity: 1,
                      },
                    },
                  }}
                >
                  {collapsed ? (
                    <Tooltip
                      title={`Restore JSON from ${new Date(entry.id).toLocaleTimeString()}`}
                      placement="right"
                    >
                      <Box
                        sx={{
                          display: "flex",
                          width: "100%",
                          justifyContent: "center",
                          color: "primary.main",
                        }}
                      >
                        <Code fontSize="small" />
                      </Box>
                    </Tooltip>
                  ) : (
                    <Box sx={{ width: "100%" }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 0.5,
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 700,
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
                            opacity: 0.6,
                            transition: "opacity 0.15s ease",
                          }}
                        >
                          <Tooltip title="Copy snippet" placement="top">
                            <IconButton
                              size="small"
                              onClick={(e) => handleCopySnippet(e, entry)}
                              sx={{ p: 0.25 }}
                            >
                              {copiedId === entry.id ? (
                                <Check fontSize="inherit" color="success" />
                              ) : (
                                <ContentCopy fontSize="inherit" />
                              )}
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "text.secondary",
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.72rem",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                          display: "block",
                          bgcolor: (theme) =>
                            theme.palette.mode === "dark"
                              ? "#060811"
                              : "rgba(0, 0, 0, 0.04)",
                          p: 0.5,
                          borderRadius: "4px",
                          border: "1px solid",
                          borderColor: (theme) =>
                            theme.palette.mode === "dark"
                              ? "#1e293b"
                              : "rgba(0, 0, 0, 0.04)",
                        }}
                      >
                        {entry.json.replace(/\s+/g, " ").substring(0, 42)}
                        {entry.json.length > 42 ? "..." : ""}
                      </Typography>
                    </Box>
                  )}
                </ListItemButton>
              </ListItem>
            ))}

            {filteredHistory.length === 0 && !collapsed && (
              <Box
                sx={{
                  p: 4,
                  textAlign: "center",
                  color: "text.disabled",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                <Code sx={{ fontSize: 36, opacity: 0.4 }} />
                <Typography variant="body2" sx={{ fontSize: "0.8125rem", color: "#94a3b8" }}>
                  {searchQuery ? "No matching entries" : "No format history yet"}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Formatted JSON will automatically appear here
                </Typography>
              </Box>
            )}
          </List>
        </Box>
      </Drawer>

      {/* Clear Confirmation Dialog */}
      <SharedDialog
        open={clearDialogOpen}
        title="Clear Format History?"
        content="Are you sure you want to clear your local format history? This action cannot be undone."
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
