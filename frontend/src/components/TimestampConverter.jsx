"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  IconButton,
  Tooltip,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  AccessTime,
  Check,
  ContentCopy,
  Sync,
  Language,
  Public,
  Today,
  Schedule,
} from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import SharedPageHeader from "./SharedPageHeader";
import SharedStatTile from "./SharedStatTile";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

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
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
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

    let ts = parseInt(target.toString().trim(), 10);
    if (isNaN(ts)) {
      const parsedDate = new Date(target);
      if (!isNaN(parsedDate.getTime())) {
        setConvertedDate(parsedDate);
        return;
      }
      setConvertedDate("INVALID");
      return;
    }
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
    <Box>
      <SharedPageHeader
        title="Unix Epoch & Timestamp Converter"
        description="Convert between 10/13-digit Unix epoch timestamps and human-readable ISO-8601, UTC, and local date strings."
        icon={<AccessTime />}
        actions={
          <Box display="flex" alignItems="center" gap={1}>
            <SharedChip label="Live Clock" color="success" dot pulse size="small" />
            <SharedButton
              variant="contained"
              color="primary"
              size="toolbar"
              startIcon={<Sync sx={{ fontSize: 15 }} />}
              onClick={handleGetCurrentTime}
            >
              Insert Current Time
            </SharedButton>
          </Box>
        }
      />

      {/* Live Telemetry Stat Tiles (§7.2 AppStatTile) */}
      <Grid container spacing={2} sx={{ mb: 2.5 }}>
        <Grid item xs={12} sm={6}>
          <SharedStatTile
            label="Epoch Milliseconds (13 Digits)"
            icon={<Schedule />}
            value={currentTimestamp || "—"}
            valueColor={isDark ? UI_COLORS.interactive : "primary.main"}
            action={
              <Tooltip title="Copy milliseconds">
                <IconButton
                  size="small"
                  onClick={() => copyToClipboard(currentTimestamp.toString(), setCopiedMs)}
                  sx={{ borderRadius: UI_RADIUS.control }}
                >
                  {copiedMs ? (
                    <Check sx={{ fontSize: 14, color: "success.main" }} />
                  ) : (
                    <ContentCopy sx={{ fontSize: 14 }} />
                  )}
                </IconButton>
              </Tooltip>
            }
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <SharedStatTile
            label="Epoch Seconds (10 Digits)"
            icon={<AccessTime />}
            value={seconds || "—"}
            action={
              <Tooltip title="Copy seconds">
                <IconButton
                  size="small"
                  onClick={() => copyToClipboard(seconds.toString(), setCopiedSec)}
                  sx={{ borderRadius: UI_RADIUS.control }}
                >
                  {copiedSec ? (
                    <Check sx={{ fontSize: 14, color: "success.main" }} />
                  ) : (
                    <ContentCopy sx={{ fontSize: 14 }} />
                  )}
                </IconButton>
              </Tooltip>
            }
          />
        </Grid>
      </Grid>

      <SharedCard sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Typography variant="h3" sx={{ fontWeight: 600, mb: 2 }}>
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
                  fontFamily: FONT_FAMILIES.mono,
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
              startIcon={<AccessTime sx={{ fontSize: 17 }} />}
              sx={{ height: 42 }}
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
          <SharedButton variant="outlined" color="inherit" size="small" onClick={() => handleOffset(-24)}>
            -24 Hours
          </SharedButton>
          <SharedButton variant="outlined" color="inherit" size="small" onClick={() => handleOffset(-1)}>
            -1 Hour
          </SharedButton>
          <SharedButton variant="outlined" color="inherit" size="small" onClick={() => handleOffset(1)}>
            +1 Hour
          </SharedButton>
          <SharedButton variant="outlined" color="inherit" size="small" onClick={() => handleOffset(24)}>
            +24 Hours
          </SharedButton>
        </Box>

        {/* Results Grouped Detail Panel (§7.7) */}
        {convertedDate && (
          <Box sx={{ mt: 3 }}>
            {convertedDate === "INVALID" ? (
              <Box
                sx={{
                  p: 2,
                  borderRadius: UI_RADIUS.surface,
                  bgcolor: alpha(theme.palette.error.main, 0.1),
                  border: "1px solid",
                  borderColor: alpha(theme.palette.error.main, 0.35),
                }}
              >
                <Typography variant="body2" color="error" fontWeight={500}>
                  Invalid timestamp value. Please enter a valid 10/13 digit epoch number or ISO date string.
                </Typography>
              </Box>
            ) : (
              <Box
                sx={{
                  borderRadius: UI_RADIUS.surface,
                  border: "1px solid",
                  borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
                  overflow: "hidden",
                  bgcolor: isDark ? UI_COLORS.input : "#FFFFFF",
                }}
              >
                {/* Header Strip */}
                <Box
                  sx={{
                    px: 2,
                    py: 1.25,
                    bgcolor: isDark ? UI_COLORS.raised : "#F8FAFC",
                    borderBottom: "1px solid",
                    borderColor: "divider",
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
                      color: "text.secondary",
                      fontSize: "0.68rem",
                    }}
                  >
                    Conversion Results
                  </Typography>
                  <SharedChip label={formatRelativeTime(convertedDate)} size="small" color="neutral" />
                </Box>

                {/* Rows */}
                <Box>
                  {/* ISO 8601 */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 2,
                      py: 1.5,
                      borderBottom: "1px solid",
                      borderColor: "divider",
                      gap: 1.5,
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1} sx={{ minWidth: 140 }}>
                      <Public sx={{ fontSize: 16, color: "primary.main" }} />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
                        ISO 8601 (UTC)
                      </Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      className="font-mono tabular-nums"
                      sx={{
                        flex: 1,
                        wordBreak: "break-word",
                        fontWeight: 600,
                        color: isDark ? UI_COLORS.interactive : "primary.main",
                      }}
                    >
                      {convertedDate.toISOString()}
                    </Typography>
                    <Tooltip title="Copy ISO string">
                      <IconButton
                        size="small"
                        onClick={() => copyToClipboard(convertedDate.toISOString(), setCopiedIso)}
                        sx={{ borderRadius: UI_RADIUS.control }}
                      >
                        {copiedIso ? (
                          <Check sx={{ fontSize: 15, color: "success.main" }} />
                        ) : (
                          <ContentCopy sx={{ fontSize: 15 }} />
                        )}
                      </IconButton>
                    </Tooltip>
                  </Box>

                  {/* Local Time */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      px: 2,
                      py: 1.5,
                      borderBottom: "1px solid",
                      borderColor: "divider",
                      gap: 1.5,
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1} sx={{ minWidth: 140 }}>
                      <Today sx={{ fontSize: 16, color: "warning.main" }} />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
                        Local Format
                      </Typography>
                    </Box>
                    <Typography variant="body2" className="tabular-nums" sx={{ flex: 1, fontWeight: 500 }}>
                      {convertedDate.toLocaleString()}
                    </Typography>
                  </Box>

                  {/* UTC String */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      px: 2,
                      py: 1.5,
                      gap: 1.5,
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1} sx={{ minWidth: 140 }}>
                      <Language sx={{ fontSize: 16, color: "info.main" }} />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
                        UTC String
                      </Typography>
                    </Box>
                    <Typography variant="body2" className="font-mono tabular-nums" sx={{ flex: 1 }}>
                      {convertedDate.toUTCString()}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        )}
      </SharedCard>
    </Box>
  );
}
