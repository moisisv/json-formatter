"use client";

import React, { useState } from "react";
import { Box, Typography, Switch, FormControlLabel, IconButton, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Check, ContentCopy, Fingerprint, LockOpen, Clear } from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";

export default function MD5Hasher() {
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

  const displayOutput = uppercase && output && !output.startsWith("Error:")
    ? output.toUpperCase()
    : output;

  const handleCopy = () => {
    if (!displayOutput) return;
    navigator.clipboard.writeText(displayOutput).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <SharedCard sx={{ p: { xs: 2.5, sm: 4 } }}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={1} flexWrap="wrap" gap={1}>
        <Box display="flex" alignItems="center" gap={1.25}>
          <Fingerprint color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            MD5 Hash Generator
          </Typography>
        </Box>
        <SharedChip
          label="128-bit Checksum"
          size="small"
          color="secondary"
          sx={{ height: 22, fontSize: "0.7rem" }}
        />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Calculate cryptographic MD5 32-character hexadecimal digest values for any text payload.
      </Typography>

      {/* Input */}
      <Box sx={{ position: "relative" }}>
        <SharedTextField
          label="Plain Input Text"
          multiline
          minRows={5}
          maxRows={12}
          placeholder="Enter text to generate MD5 cryptographic hash..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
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

      {/* Options & Action */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mt: 2,
          mb: 3,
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
            <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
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
          startIcon={<LockOpen />}
          sx={{ px: 3.5 }}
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
            borderRadius: "8px",
            border: "1px solid",
            borderColor: (theme) =>
              output.startsWith("Error:")
                ? theme.palette.error.main
                : theme.palette.mode === "dark"
                ? "#1e293b"
                : "rgba(37, 99, 235, 0.3)",
            bgcolor: (theme) =>
              output.startsWith("Error:")
                ? alpha(theme.palette.error.main, 0.08)
                : theme.palette.mode === "dark"
                ? "#080c17"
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
              MD5 Checksum (32 Hex Digits)
            </Typography>
            {!output.startsWith("Error:") && (
              <SharedChip label="32 Hex" size="small" color="primary" />
            )}
          </Box>

          <SharedTextField
            value={displayOutput}
            InputProps={{ readOnly: true }}
            margin="none"
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 600,
                fontSize: "0.95rem",
                letterSpacing: "0.04em",
                color: (theme) =>
                  output.startsWith("Error:") ? theme.palette.error.main : theme.palette.primary.main,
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
                {copied ? "Copied to Clipboard!" : "Copy Hash"}
              </SharedButton>
            </Box>
          )}
        </Box>
      )}
    </SharedCard>
  );
}
