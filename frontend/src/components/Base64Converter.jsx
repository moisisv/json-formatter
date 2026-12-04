"use client";

import React, { useState } from "react";
import { Box, Typography, IconButton, Switch, FormControlLabel } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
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
import SharedPageHeader from "./SharedPageHeader";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

export default function Base64Converter() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [mode, setMode] = useState("encode");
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

  const isError = output.startsWith("Error:");

  return (
    <Box>
      <SharedPageHeader
        title="Base64 Converter"
        description="Encode UTF-8 text into standard or URL-safe Base64, or decode Base64 strings cleanly."
        icon={<Transform />}
        actions={<SharedChip label="UTF-8 & Unicode Ready" size="small" color="secondary" pill />}
      />

      <SharedCard sx={{ p: { xs: 2.5, sm: 3 } }}>
        {/* Mode & Options Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
            mb: 2.5,
          }}
        >
          <SharedTabSelection
            value={mode}
            onChange={toggleMode}
            options={[
              { value: "encode", label: "Encode", icon: <KeyboardTab sx={{ fontSize: 16 }} /> },
              { value: "decode", label: "Decode", icon: <MergeType sx={{ fontSize: 16 }} /> },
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
              <Typography variant="caption" sx={{ fontWeight: 500, color: "text.secondary" }}>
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
            margin="none"
            placeholder={
              mode === "encode"
                ? "Enter plain text or JSON to encode into base64..."
                : "Paste base64 string to decode into UTF-8..."
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: mode === "decode" ? FONT_FAMILIES.mono : "inherit",
                fontSize: "0.875rem",
              },
            }}
          />
          {input && (
            <Box
              sx={{
                position: "absolute",
                top: 10,
                right: 10,
                display: "flex",
                alignItems: "center",
                gap: 0.75,
              }}
            >
              <SharedChip label={`${input.length} chars`} size="small" color="primary" />
              <IconButton size="small" onClick={() => setInput("")} aria-label="Clear input">
                <Clear sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          )}
        </Box>

        {/* Action Bar */}
        <Box display="flex" justifyContent="flex-end" alignItems="center" gap={1.25} mt={2}>
          {output && !isError && (
            <SharedButton
              variant="outlined"
              color="inherit"
              onClick={handleSwap}
              startIcon={<SwapVert sx={{ fontSize: 17 }} />}
            >
              Swap Input/Output
            </SharedButton>
          )}

          <SharedButton
            variant="contained"
            color="primary"
            onClick={handleConvert}
            disabled={!input}
            startIcon={<Transform sx={{ fontSize: 17 }} />}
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
              borderRadius: UI_RADIUS.surface,
              border: "1px solid",
              borderColor: isError
                ? "error.main"
                : isDark
                ? UI_COLORS.border
                : LIGHT_COLORS.border,
              bgcolor: isError
                ? alpha(theme.palette.error.main, 0.08)
                : isDark
                ? UI_COLORS.raised
                : "#F8FAFC",
            }}
          >
            <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: isError ? "error.main" : "text.secondary",
                  fontSize: "0.72rem",
                }}
              >
                {isError ? "Conversion Error" : "Conversion Output"}
              </Typography>
              {!isError && <SharedChip label={`${output.length} chars`} size="small" color="success" />}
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
                  fontFamily: FONT_FAMILIES.mono,
                  fontSize: "0.85rem",
                  color: isError ? "error.main" : "text.primary",
                },
              }}
            />

            {!isError && (
              <Box display="flex" justifyContent="flex-end" mt={2}>
                <SharedButton
                  variant="outlined"
                  color="inherit"
                  size="small"
                  onClick={handleCopy}
                  startIcon={copied ? <Check sx={{ fontSize: 16 }} /> : <ContentCopy sx={{ fontSize: 16 }} />}
                >
                  {copied ? "Copied!" : "Copy Result"}
                </SharedButton>
              </Box>
            )}
          </Box>
        )}
      </SharedCard>
    </Box>
  );
}
