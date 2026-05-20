"use client";

import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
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
  ...props
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: "6px",
          p: 1,
        },
      }}
      {...props}
    >
      {title && <DialogTitle sx={{ fontWeight: 600 }}>{title}</DialogTitle>}
      <DialogContent>
        {typeof content === "string" ? (
          <DialogContentText>{content}</DialogContentText>
        ) : (
          content
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2, display: "flex", justifyContent: "space-between" }}>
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
