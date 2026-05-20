"use client";

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Check, ContentCopy, KeyboardTab, MergeType } from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";

export default function Base64Converter() {
  const [mode, setMode] = useState("encode"); // 'encode' | 'decode'
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    if (mode === "encode") {
      try {
        setOutput(btoa(input));
      } catch {
        setOutput("Error: Unable to encode binary data / non-ASCII characters");
      }
    } else {
      try {
        const bytes = Uint8Array.from(atob(input), (c) => c.charCodeAt(0));
        const decoded = new TextDecoder("utf-8").decode(bytes);
        setOutput(decoded);
      } catch {
        setOutput("Error: Invalid Base64 string");
      }
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const toggleMode = (newMode) => {
    setMode(newMode);
    setInput("");
    setOutput("");
  };

  return (
    <SharedCard sx={{ p: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Base64 Converter
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Encode text to base64 format or decode base64 strings back to UTF-8 text.
      </Typography>

      <Box
        sx={{
          display: "inline-flex",
          p: 0.5,
          borderRadius: "6px",
          bgcolor: (theme) => theme.palette.background.default,
          border: (theme) => `1px solid ${theme.palette.divider}`,
          mb: 3,
        }}
      >
        <SharedButton
          variant="text"
          onClick={() => toggleMode("encode")}
          startIcon={<KeyboardTab />}
          sx={{
            borderRadius: "4px",
            px: 3,
            py: 1,
            fontWeight: 600,
            bgcolor: (theme) =>
              mode === "encode"
                ? alpha(theme.palette.primary.main, 0.15)
                : "transparent",
            color: (theme) =>
              mode === "encode"
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
            border: (theme) =>
              mode === "encode"
                ? `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
                : "1px solid transparent",
            "&:hover": {
              bgcolor: (theme) =>
                mode === "encode"
                  ? alpha(theme.palette.primary.main, 0.22)
                  : theme.palette.action.hover,
              color: (theme) =>
                mode === "encode"
                  ? theme.palette.primary.main
                  : theme.palette.text.primary,
            },
          }}
        >
          Encode
        </SharedButton>
        <SharedButton
          variant="text"
          onClick={() => toggleMode("decode")}
          startIcon={<MergeType />}
          sx={{
            borderRadius: "4px",
            px: 3,
            py: 1,
            fontWeight: 600,
            bgcolor: (theme) =>
              mode === "decode"
                ? alpha(theme.palette.primary.main, 0.15)
                : "transparent",
            color: (theme) =>
              mode === "decode"
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
            border: (theme) =>
              mode === "decode"
                ? `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
                : "1px solid transparent",
            "&:hover": {
              bgcolor: (theme) =>
                mode === "decode"
                  ? alpha(theme.palette.primary.main, 0.22)
                  : theme.palette.action.hover,
              color: (theme) =>
                mode === "decode"
                  ? theme.palette.primary.main
                  : theme.palette.text.primary,
            },
          }}
        >
          Decode
        </SharedButton>
      </Box>

      {/* Input */}
      <SharedTextField
        label={mode === "encode" ? "Source Text" : "Base64 String"}
        multiline
        minRows={6}
        maxRows={12}
        placeholder={
          mode === "encode"
            ? "Enter text to encode into base64..."
            : "Enter base64 string to decode..."
        }
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <Box display="flex" justifyContent="flex-end" mt={2} mb={3}>
        <SharedButton variant="contained" color="primary" onClick={handleConvert} disabled={!input}>
          {mode === "encode" ? "Encode to Base64" : "Decode from Base64"}
        </SharedButton>
      </Box>

      {/* Output */}
      {output && (
        <Box sx={{ mt: 2 }}>
          <SharedTextField
            label="Output"
            multiline
            minRows={6}
            maxRows={12}
            value={output}
            InputProps={{ readOnly: true }}
          />
          <Box display="flex" justifyContent="flex-end" mt={1.5}>
            <SharedButton
              variant="outlined"
              color="inherit"
              onClick={handleCopy}
              disabled={output.startsWith("Error:")}
              startIcon={copied ? <Check /> : <ContentCopy />}
            >
              {copied ? "Copied!" : "Copy Result"}
            </SharedButton>
          </Box>
        </Box>
      )}
    </SharedCard>
  );
}
