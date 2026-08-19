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
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import SharedButton from "./SharedButton";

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
  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          },
        },
      }}
      PaperProps={{
        sx: {
          borderRadius: "16px",
          p: 1.5,
          border: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(255, 255, 255, 0.12)"
              : "rgba(15, 23, 42, 0.1)",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(15, 23, 42, 0.88)"
              : "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          boxShadow: "0 24px 48px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)",
          maxWidth: "460px",
          width: "100%",
        },
      }}
      {...props}
    >
      {title && (
        <DialogTitle sx={{ px: 2.5, pt: 2, pb: 1, display: "flex", alignItems: "center", gap: 1.5 }}>
          {icon && <Box sx={{ display: "flex", color: `${confirmColor}.main` }}>{icon}</Box>}
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
        </DialogTitle>
      )}
      <DialogContent sx={{ px: 2.5, py: 1.5 }}>
        {typeof content === "string" ? (
          <DialogContentText
            sx={{
              color: "text.secondary",
              fontSize: "0.9375rem",
              lineHeight: 1.6,
            }}
          >
            {content}
          </DialogContentText>
        ) : (
          content
        )}
      </DialogContent>
      <DialogActions sx={{ px: 2.5, pt: 2, pb: 1.5, display: "flex", justifyContent: "flex-end", gap: 1.5 }}>
        <SharedButton variant="outlined" color="inherit" onClick={onClose}>
          {cancelText}
        </SharedButton>
        <SharedButton
          variant="contained"
          color={confirmColor}
          loading={loading}
          onClick={onConfirm}
        >
          {confirmText}
        </SharedButton>
      </DialogActions>
    </Dialog>
  );
}
