"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Box,
  Typography,
  Divider,
  Stack,
  Grid,
  IconButton,
  Tooltip,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import {
  AccessTime,
  Check,
  ContentCopy,
  Sync,
  Schedule,
  Language,
  Public,
  Today,
} from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";

function formatRelativeTime(date) {
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffSec = Math.round(diffMs / 1000);
  const diffMin = Math.round(diffSec / 60);
  const diffHours = Math.round(diffMin / 60);
  const diffDays = Math.round(diffHours / 24);

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  if (Math.abs(diffSec) < 60) return rtf.format(diffSec, "second");
  if (Math.abs(diffMin) < 60) return rtf.format(diffMin, "minute");
  if (Math.abs(diffHours) < 24) return rtf.format(diffHours, "hour");
  return rtf.format(diffDays, "day");
}

export default function TimestampConverter() {
  const [currentTimestamp, setCurrentTimestamp] = useState(0);
  const [input, setInput] = useState("");
  const [convertedDate, setConvertedDate] = useState(null);
  const [copiedMs, setCopiedMs] = useState(false);
  const [copiedSec, setCopiedSec] = useState(false);
  const [copiedIso, setCopiedIso] = useState(false);

  useEffect(() => {
    setCurrentTimestamp(Date.now());
    const interval = setInterval(() => {
      setCurrentTimestamp(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleGetCurrentTime = () => {
    const now = Date.now();
    setCurrentTimestamp(now);
    setInput(now.toString());
    setConvertedDate(new Date(now));
  };

  const handleConvert = (customInput) => {
    const target = customInput !== undefined ? customInput : input;
    if (!target) return;

    let ts = parseInt(target.toString().trim());
    if (isNaN(ts)) {
      // Try parsing as ISO or date string
      const parsedDate = new Date(target);
      if (!isNaN(parsedDate.getTime())) {
        setConvertedDate(parsedDate);
        return;
      }
      setConvertedDate("INVALID");
      return;
    }
    // If timestamp is in seconds (10 digits), convert to ms
    if (ts < 10000000000) {
      ts = ts * 1000;
    }
    setConvertedDate(new Date(ts));
  };

  const handleOffset = (offsetHours) => {
    const base = convertedDate && convertedDate !== "INVALID" ? convertedDate.getTime() : Date.now();
    const newTs = base + offsetHours * 3600 * 1000;
    setInput(newTs.toString());
    setConvertedDate(new Date(newTs));
  };

  const copyToClipboard = (text, setCopied) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const seconds = Math.floor(currentTimestamp / 1000);

  return (
    <SharedCard sx={{ p: { xs: 2.5, sm: 4 } }}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={1} flexWrap="wrap" gap={1}>
        <Box display="flex" alignItems="center" gap={1.25}>
          <AccessTime color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Unix Epoch & Timestamp Converter
          </Typography>
        </Box>
        <SharedChip
          label="Live Clock"
          color="success"
          dot
          size="small"
          sx={{ height: 22, fontSize: "0.7rem" }}
        />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Convert between Unix epoch timestamps (seconds/milliseconds) and human-readable UTC/local date strings.
      </Typography>

      {/* Live Glowing Stats Banner */}
      <Box
        sx={{
          p: { xs: 2, sm: 3 },
          mb: 4,
          borderRadius: "12px",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(15, 23, 42, 0.55)"
              : "rgba(241, 245, 249, 0.8)",
          backdropFilter: "blur(16px)",
          border: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark"
              ? alpha(theme.palette.primary.main, 0.25)
              : alpha(theme.palette.primary.main, 0.2),
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? `0 8px 24px 0 rgba(0, 0, 0, 0.3), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)`
              : `0 8px 24px 0 rgba(31, 38, 135, 0.05), inset 0 1px 0 0 rgba(255, 255, 255, 0.8)`,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 2, sm: 4 }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          flexWrap="wrap"
          useFlexGap
        >
          {/* Milliseconds */}
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              display="block"
              sx={{ fontWeight: 700, letterSpacing: "0.05em", fontSize: "0.68rem" }}
            >
              EPOCH MILLISECONDS (13 DIGITS)
            </Typography>
            <Box display="flex" alignItems="center" gap={1} mt={0.5}>
              <Typography
                variant="h5"
                fontWeight={700}
                sx={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "primary.main",
                  fontSize: { xs: "1.1rem", sm: "1.3rem" },
                }}
              >
                {currentTimestamp || "Loading..."}
              </Typography>
              <Tooltip title="Copy milliseconds">
                <IconButton
                  size="small"
                  onClick={() => copyToClipboard(currentTimestamp.toString(), setCopiedMs)}
                >
                  {copiedMs ? <Check fontSize="inherit" color="success" /> : <ContentCopy fontSize="inherit" />}
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ display: { xs: "none", sm: "block" } }} />

          {/* Seconds */}
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              display="block"
              sx={{ fontWeight: 700, letterSpacing: "0.05em", fontSize: "0.68rem" }}
            >
              EPOCH SECONDS (10 DIGITS)
            </Typography>
            <Box display="flex" alignItems="center" gap={1} mt={0.5}>
              <Typography
                variant="h5"
                fontWeight={700}
                sx={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: { xs: "1.1rem", sm: "1.3rem" },
                }}
              >
                {seconds || "Loading..."}
              </Typography>
              <Tooltip title="Copy seconds">
                <IconButton
                  size="small"
                  onClick={() => copyToClipboard(seconds.toString(), setCopiedSec)}
                >
                  {copiedSec ? <Check fontSize="inherit" color="success" /> : <ContentCopy fontSize="inherit" />}
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ display: { xs: "none", md: "block" } }} />

          {/* Action */}
          <SharedButton
            variant="contained"
            color="primary"
            startIcon={<Sync />}
            onClick={handleGetCurrentTime}
            size="small"
          >
            Insert Current Time
          </SharedButton>
        </Stack>
      </Box>

      {/* Converter Form */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5, fontSize: "0.95rem" }}>
        Convert Timestamp to Date
      </Typography>

      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={8} md={9}>
          <SharedTextField
            label="Timestamp or ISO String"
            placeholder="e.g. 1732467762000 or 1732467762 or 2026-08-19"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              handleConvert(e.target.value);
            }}
            margin="none"
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: "'JetBrains Mono', monospace",
              },
            }}
          />
        </Grid>
        <Grid item xs={12} sm={4} md={3}>
          <SharedButton
            variant="contained"
            color="primary"
            fullWidth
            onClick={() => handleConvert()}
            disabled={!input}
            startIcon={<AccessTime />}
            sx={{ height: 50 }}
          >
            Convert
          </SharedButton>
        </Grid>
      </Grid>

      {/* Quick Offset Shortcuts */}
      <Box display="flex" alignItems="center" gap={1} mt={2} flexWrap="wrap">
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mr: 0.5 }}>
          Quick Offsets:
        </Typography>
        <SharedButton variant="outlined" size="small" onClick={() => handleOffset(-24)}>
          -24 Hours
        </SharedButton>
        <SharedButton variant="outlined" size="small" onClick={() => handleOffset(-1)}>
          -1 Hour
        </SharedButton>
        <SharedButton variant="outlined" size="small" onClick={() => handleOffset(1)}>
          +1 Hour
        </SharedButton>
        <SharedButton variant="outlined" size="small" onClick={() => handleOffset(24)}>
          +24 Hours
        </SharedButton>
      </Box>

      {/* Results View */}
      {convertedDate && (
        <Box sx={{ mt: 4 }}>
          {convertedDate === "INVALID" ? (
            <Box
              sx={{
                p: 2,
                borderRadius: "8px",
                bgcolor: (theme) => alpha(theme.palette.error.main, 0.1),
                border: "1px solid",
                borderColor: "error.main",
              }}
            >
              <Typography variant="body2" color="error" fontWeight={600}>
                Invalid timestamp value. Please enter a valid 10/13 digit epoch number or ISO date string.
              </Typography>
            </Box>
          ) : (
            <Box
              sx={{
                borderRadius: "12px",
                border: "1px solid",
                borderColor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(255, 255, 255, 0.08)"
                    : "rgba(15, 23, 42, 0.08)",
                overflow: "hidden",
                bgcolor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(11, 15, 25, 0.6)"
                    : "rgba(255, 255, 255, 0.6)",
                backdropFilter: "blur(16px)",
              }}
            >
              {/* Header */}
              <Box
                sx={{
                  px: 2.5,
                  py: 1.5,
                  bgcolor: (theme) =>
                    theme.palette.mode === "dark"
                      ? "rgba(56, 189, 248, 0.1)"
                      : "rgba(2, 132, 199, 0.08)",
                  borderBottom: "1px solid",
                  borderColor: (theme) =>
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.08)"
                      : "rgba(15, 23, 42, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "primary.main",
                    fontSize: "0.72rem",
                  }}
                >
                  Conversion Results
                </Typography>
                <SharedChip
                  label={formatRelativeTime(convertedDate)}
                  size="small"
                  color="secondary"
                />
              </Box>

              {/* Rows */}
              <Box>
                {/* ISO 8601 */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 2.5,
                    py: 1.75,
                    borderBottom: "1px solid",
                    borderColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.06)"
                        : "rgba(15, 23, 42, 0.06)",
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1.25} sx={{ minWidth: 150 }}>
                    <Public fontSize="small" color="primary" />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
                      ISO 8601 (UTC)
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      flex: 1,
                      wordBreak: "break-word",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 600,
                      color: "primary.main",
                    }}
                  >
                    {convertedDate.toISOString()}
                  </Typography>
                  <Tooltip title="Copy ISO string">
                    <IconButton
                      size="small"
                      onClick={() => copyToClipboard(convertedDate.toISOString(), setCopiedIso)}
                    >
                      {copiedIso ? <Check fontSize="inherit" color="success" /> : <ContentCopy fontSize="inherit" />}
                    </IconButton>
                  </Tooltip>
                </Box>

                {/* Local Time */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    px: 2.5,
                    py: 1.75,
                    borderBottom: "1px solid",
                    borderColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.06)"
                        : "rgba(15, 23, 42, 0.06)",
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1.25} sx={{ minWidth: 150 }}>
                    <Today fontSize="small" color="secondary" />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
                      Local Format
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ flex: 1, wordBreak: "break-word", fontWeight: 500 }}>
                    {convertedDate.toLocaleString()}
                  </Typography>
                </Box>

                {/* UTC String */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    px: 2.5,
                    py: 1.75,
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1.25} sx={{ minWidth: 150 }}>
                    <Language fontSize="small" color="info" />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
                      UTC String
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ flex: 1, wordBreak: "break-word", fontFamily: "'JetBrains Mono', monospace" }}>
                    {convertedDate.toUTCString()}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}
        </Box>
      )}
    </SharedCard>
  );
}
