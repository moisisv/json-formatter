"use client";

import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { WarningAmber, Close } from "@mui/icons-material";
import SharedButton from "./SharedButton";
import { UI_COLORS, LIGHT_COLORS, UI_RADIUS } from "../constants/designTokens";

export default function SharedDialog({
  open,
  title,
  content,
  onClose,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  confirmColor = "primary",
  icon,
  ...props
}) {
  const isDestructive = confirmColor === "error";
  const resolvedIcon = icon || (isDestructive ? <WarningAmber fontSize="small" /> : null);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
          },
        },
      }}
      PaperProps={{
        sx: {
          borderRadius: UI_RADIUS.surface,
          border: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark" ? UI_COLORS.border : LIGHT_COLORS.border,
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? UI_COLORS.surface : LIGHT_COLORS.surface,
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.55)",
          maxWidth: "460px",
          width: "100%",
          overflow: "hidden",
        },
      }}
      {...props}
    >
      {title && (
        <DialogTitle
          sx={{
            px: 3,
            pt: 2.5,
            pb: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Box display="flex" alignItems="center" gap={1.5}>
            {resolvedIcon && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  borderRadius: "9999px",
                  flexShrink: 0,
                  bgcolor: isDestructive
                    ? "rgba(239, 68, 68, 0.1)"
                    : "rgba(10, 143, 220, 0.12)",
                  color: isDestructive ? "#EF4444" : "primary.main",
                  border: "1px solid",
                  borderColor: isDestructive
                    ? "rgba(239, 68, 68, 0.2)"
                    : "rgba(10, 143, 220, 0.25)",
                }}
              >
                {resolvedIcon}
              </Box>
            )}
            <Typography variant="h2" sx={{ fontWeight: 600, fontSize: "1.125rem" }}>
              {title}
            </Typography>
          </Box>
          <IconButton
            size="small"
            onClick={onClose}
            aria-label="Close dialog"
            sx={{
              width: 32,
              height: 32,
              borderRadius: UI_RADIUS.control,
              color: "text.secondary",
              "&:hover": {
                bgcolor: "rgba(100, 116, 139, 0.12)",
              },
            }}
          >
            <Close sx={{ fontSize: 16 }} />
          </IconButton>
        </DialogTitle>
      )}
      <DialogContent sx={{ px: 3, py: 1.5 }}>
        {typeof content === "string" ? (
          <DialogContentText
            sx={{
              color: "text.secondary",
              fontSize: "0.875rem",
              lineHeight: 1.6,
            }}
          >
            {content}
          </DialogContentText>
        ) : (
          content
        )}
      </DialogContent>
      <DialogActions
        sx={{
          px: 3,
          py: 1.75,
          mt: 1,
          borderTop: "1px solid",
          borderColor: "divider",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(255, 255, 255, 0.02)"
              : "rgba(248, 250, 252, 0.7)",
          display: "flex",
          justifyContent: "flex-end",
          gap: 1.25,
        }}
      >
        <SharedButton variant="outlined" color="inherit" size="small" onClick={onClose}>
          {cancelText}
        </SharedButton>
        <SharedButton
          variant="contained"
          color={confirmColor}
          size="small"
          loading={loading}
          onClick={onConfirm}
        >
          {confirmText}
        </SharedButton>
      </DialogActions>
    </Dialog>
  );
}
