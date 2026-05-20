"use client";

import React, { useState } from "react";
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
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { ChevronLeft, ChevronRight, DeleteOutline, History } from "@mui/icons-material";
import SharedButton from "./SharedButton";
import SharedDialog from "./SharedDialog";

export default function HistoryDrawer({ history = [], onRestore, onClearHistory }) {
  const [collapsed, setCollapsed] = useState(false);
  const [clearDialogOpen, setClearDialogOpen] = useState(false);

  const drawerWidth = collapsed ? 60 : 280;

  return (
    <>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          transition: "width 0.2s ease-in-out",
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            transition: "width 0.2s ease-in-out",
            borderRight: "1px solid",
            borderColor: (theme) => theme.palette.divider,
            bgcolor: (theme) => theme.palette.background.default,
            display: "flex",
            flexDirection: "column",
            overflowX: "hidden",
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
          }}
        >
          {!collapsed && (
            <Box display="flex" alignItems="center" gap={1}>
              <History color="primary" />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                History
              </Typography>
            </Box>
          )}

          <IconButton
            onClick={() => setCollapsed(!collapsed)}
            sx={{
              transform: collapsed ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s",
            }}
          >
            <ChevronLeft />
          </IconButton>
        </Box>

        <Divider />

        {/* Clear History Button */}
        {!collapsed && (
          <Box sx={{ p: 2 }}>
            <SharedButton
              variant="outlined"
              color="error"
              size="small"
              fullWidth
              disabled={history.length === 0}
              startIcon={<DeleteOutline />}
              onClick={() => setClearDialogOpen(true)}
            >
              Clear History
            </SharedButton>
          </Box>
        )}

        {collapsed && (
          <Box sx={{ p: 1, display: "flex", justifyContent: "center" }}>
            <Tooltip title="Clear History" placement="right">
              <span>
                <IconButton
                  color="error"
                  disabled={history.length === 0}
                  onClick={() => setClearDialogOpen(true)}
                  size="small"
                >
                  <DeleteOutline />
                </IconButton>
              </span>
            </Tooltip>
          </Box>
        )}

        <Divider />

        {/* History List */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: (theme) => alpha(theme.palette.text.disabled, 0.2),
              borderRadius: "3px",
            },
          }}
        >
          <List dense sx={{ p: 0 }}>
            {history.map((entry) => (
              <ListItem key={entry.id} disablePadding>
                <ListItemButton
                  onClick={() => onRestore(entry.json)}
                  sx={{
                    px: collapsed ? 1.5 : 2,
                    py: 1.5,
                    borderBottom: "1px solid",
                    borderColor: (theme) => alpha(theme.palette.divider, 0.5),
                    transition: "background-color 0.15s ease, color 0.15s ease",
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.action.hover,
                      "& .MuiListItemText-primary": {
                        color: (theme) => theme.palette.primary.main,
                      },
                    },
                  }}
                >
                  {collapsed ? (
                    <Tooltip
                      title={`Restore from ${new Date(entry.id).toLocaleTimeString()}`}
                      placement="right"
                    >
                      <Box sx={{ display: "flex", width: "100%", justifyContent: "center" }}>
                        <History fontSize="small" />
                      </Box>
                    </Tooltip>
                  ) : (
                    <ListItemText
                      primary={new Date(entry.id).toLocaleString(undefined, {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                      })}
                      primaryTypographyProps={{
                        variant: "caption",
                        fontWeight: 600,
                        color: "text.primary",
                      }}
                      secondary={entry.json.replace(/\s+/g, " ").substring(0, 45) + "..."}
                      secondaryTypographyProps={{
                        variant: "caption",
                        color: "text.secondary",
                        style: {
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                          display: "block",
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            ))}

            {history.length === 0 && !collapsed && (
              <Box sx={{ p: 3, textAlign: "center", color: "text.disabled" }}>
                <Typography variant="body2">No format history yet.</Typography>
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
        confirmText="Clear All"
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
