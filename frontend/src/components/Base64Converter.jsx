"use client";

import React, { useState } from "react";
import { Box, Typography, Tooltip, IconButton, Switch, FormControlLabel } from "@mui/material";
import { alpha } from "@mui/material/styles";
import {
  Check,
  ContentCopy,
  KeyboardTab,
  MergeType,
  SwapVert,
  Transform,
  Clear,
} from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedTabSelection from "./SharedTabSelection";
import SharedChip from "./SharedChip";

export default function Base64Converter() {
  const [mode, setMode] = useState("encode"); // 'encode' | 'decode'
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [urlSafe, setUrlSafe] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    if (!input) return;
    if (mode === "encode") {
      try {
        let encoded = btoa(
          encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (match, p1) =>
            String.fromCharCode("0x" + p1)
          )
        );
        if (urlSafe) {
          encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        }
        setOutput(encoded);
      } catch {
        setOutput("Error: Unable to encode input into Base64 format");
      }
    } else {
      try {
        let str = input.trim();
        if (urlSafe) {
          str = str.replace(/-/g, "+").replace(/_/g, "/");
          while (str.length % 4) {
            str += "=";
          }
        }
        const decoded = decodeURIComponent(
          atob(str)
            .split("")
            .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
        );
        setOutput(decoded);
      } catch {
        setOutput("Error: Invalid Base64 string format");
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

  const handleSwap = () => {
    if (!output || output.startsWith("Error:")) return;
    const nextMode = mode === "encode" ? "decode" : "encode";
    setMode(nextMode);
    setInput(output);
    setOutput("");
  };

  const toggleMode = (newMode) => {
    setMode(newMode);
    setInput("");
    setOutput("");
  };

  return (
    <SharedCard sx={{ p: { xs: 2.5, sm: 4 } }}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={1} flexWrap="wrap" gap={1}>
        <Box display="flex" alignItems="center" gap={1.25}>
          <Transform color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Base64 Converter
          </Typography>
        </Box>
        <SharedChip
          label="UTF-8 & Unicode Ready"
          size="small"
          color="secondary"
          sx={{ height: 22, fontSize: "0.7rem" }}
        />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Encode strings and unicode text into Base64 or decode Base64 strings back to clean UTF-8 text.
      </Typography>

      {/* Mode & Options Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <SharedTabSelection
          value={mode}
          onChange={toggleMode}
          options={[
            { value: "encode", label: "Encode", icon: <KeyboardTab /> },
            { value: "decode", label: "Decode", icon: <MergeType /> },
          ]}
        />

        <FormControlLabel
          control={
            <Switch
              size="small"
              checked={urlSafe}
              onChange={(e) => setUrlSafe(e.target.checked)}
              color="primary"
            />
          }
          label={
            <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
              URL-Safe Base64 (- and _)
            </Typography>
          }
          sx={{ m: 0 }}
        />
      </Box>

      {/* Input */}
      <Box sx={{ position: "relative" }}>
        <SharedTextField
          label={mode === "encode" ? "Source Plain Text" : "Base64 Input String"}
          multiline
          minRows={5}
          maxRows={12}
          placeholder={
            mode === "encode"
              ? "Enter plain text or JSON to encode into base64..."
              : "Paste base64 string to decode into UTF-8..."
          }
          value={input}
          onChange={(e) => setInput(e.target.value)}
          sx={{
            "& .MuiInputBase-input": {
              fontFamily: mode === "decode" ? "'JetBrains Mono', monospace" : "inherit",
              fontSize: "0.875rem",
            },
          }}
        />
        {input && (
          <Box
            sx={{
              position: "absolute",
              top: 24,
              right: 12,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <SharedChip label={`${input.length} chars`} size="small" color="primary" />
            <IconButton size="small" onClick={() => setInput("")}>
              <Clear fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Box>

      {/* Action Bar */}
      <Box display="flex" justifyContent="flex-end" alignItems="center" gap={1.5} mt={2} mb={3}>
        {output && !output.startsWith("Error:") && (
          <SharedButton
            variant="outlined"
            color="secondary"
            onClick={handleSwap}
            startIcon={<SwapVert />}
          >
            Swap Input/Output
          </SharedButton>
        )}

        <SharedButton
          variant="contained"
          color="primary"
          onClick={handleConvert}
          disabled={!input}
          startIcon={<Transform />}
          sx={{ px: 3 }}
        >
          {mode === "encode" ? "Encode to Base64" : "Decode to Text"}
        </SharedButton>
      </Box>

      {/* Output */}
      {output && (
        <Box
          sx={{
            mt: 3,
            p: 2.5,
            borderRadius: "10px",
            border: "1px solid",
            borderColor: (theme) =>
              output.startsWith("Error:")
                ? theme.palette.error.main
                : theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.08)"
                : "rgba(15, 23, 42, 0.08)",
            bgcolor: (theme) =>
              output.startsWith("Error:")
                ? alpha(theme.palette.error.main, 0.08)
                : theme.palette.mode === "dark"
                ? "rgba(11, 15, 25, 0.6)"
                : "rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: output.startsWith("Error:") ? "error.main" : "text.secondary",
                fontSize: "0.72rem",
              }}
            >
              {output.startsWith("Error:") ? "Conversion Error" : "Conversion Output"}
            </Typography>
            {!output.startsWith("Error:") && (
              <SharedChip label={`${output.length} chars`} size="small" color="success" />
            )}
          </Box>

          <SharedTextField
            multiline
            minRows={4}
            maxRows={10}
            value={output}
            InputProps={{ readOnly: true }}
            margin="none"
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.85rem",
                color: output.startsWith("Error:") ? "error.main" : "text.primary",
              },
            }}
          />

          {!output.startsWith("Error:") && (
            <Box display="flex" justifyContent="flex-end" mt={2}>
              <SharedButton
                variant="outlined"
                color="inherit"
                onClick={handleCopy}
                startIcon={copied ? <Check /> : <ContentCopy />}
              >
                {copied ? "Copied to Clipboard!" : "Copy Result"}
              </SharedButton>
            </Box>
          )}
        </Box>
      )}
    </SharedCard>
  );
}
