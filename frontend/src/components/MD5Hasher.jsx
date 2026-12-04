"use client";

import React, { useState } from "react";
import { Box, Typography, Switch, FormControlLabel, IconButton } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { Check, ContentCopy, Fingerprint, LockOpen, Clear } from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import SharedPageHeader from "./SharedPageHeader";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

export default function MD5Hasher() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [uppercase, setUppercase] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleHash = async () => {
    if (!input) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/api/md5", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      if (data.output) {
        setOutput(data.output);
      } else {
        setOutput("Error: Unable to compute MD5 hash");
      }
    } catch {
      setOutput("Error: Could not connect to hashing server");
    } finally {
      setLoading(false);
    }
  };

  const isError = output.startsWith("Error:");
  const displayOutput = uppercase && output && !isError ? output.toUpperCase() : output;

  const handleCopy = () => {
    if (!displayOutput) return;
    navigator.clipboard.writeText(displayOutput).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <Box>
      <SharedPageHeader
        title="MD5 Hash Generator"
        description="Calculate cryptographic 32-character hexadecimal MD5 checksums for any text payload."
        icon={<Fingerprint />}
        actions={<SharedChip label="128-bit Checksum" size="small" color="secondary" pill />}
      />

      <SharedCard sx={{ p: { xs: 2.5, sm: 3 } }}>
        {/* Input */}
        <Box sx={{ position: "relative" }}>
          <SharedTextField
            label="Plain Input Text"
            multiline
            minRows={5}
            maxRows={12}
            margin="none"
            placeholder="Enter text to generate MD5 cryptographic hash..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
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

        {/* Options & Action */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
            mt: 2,
          }}
        >
          <FormControlLabel
            control={
              <Switch
                size="small"
                checked={uppercase}
                onChange={(e) => setUppercase(e.target.checked)}
                color="primary"
              />
            }
            label={
              <Typography variant="caption" sx={{ fontWeight: 500, color: "text.secondary" }}>
                Uppercase Hex Output (e.g. 5D41402...)
              </Typography>
            }
            sx={{ m: 0 }}
          />

          <SharedButton
            variant="contained"
            color="primary"
            onClick={handleHash}
            loading={loading}
            disabled={!input}
            startIcon={<LockOpen sx={{ fontSize: 17 }} />}
          >
            Compute MD5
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
                MD5 Checksum (32 Hex Digits)
              </Typography>
              {!isError && <SharedChip label="32 Hex" size="small" color="primary" />}
            </Box>

            <SharedTextField
              value={displayOutput}
              InputProps={{ readOnly: true }}
              margin="none"
              sx={{
                "& .MuiInputBase-input": {
                  fontFamily: FONT_FAMILIES.mono,
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  letterSpacing: "0.04em",
                  color: isError
                    ? "error.main"
                    : isDark
                    ? UI_COLORS.interactive
                    : "primary.main",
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
                  {copied ? "Copied!" : "Copy Hash"}
                </SharedButton>
              </Box>
            )}
          </Box>
        )}
      </SharedCard>
    </Box>
  );
}
