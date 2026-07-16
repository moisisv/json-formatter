"use client";

import React, { useState, useEffect } from "react";
import { Box, Typography, Divider, Stack, Grid, IconButton, Paper } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { AccessTime, Check, ContentCopy, Sync } from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";

export default function TimestampConverter() {
  const [currentTimestamp, setCurrentTimestamp] = useState(0);
  const [input, setInput] = useState("");
  const [localTime, setLocalTime] = useState("");
  const [utcTime, setUtcTime] = useState("");
  const [copiedMs, setCopiedMs] = useState(false);
  const [copiedSec, setCopiedSec] = useState(false);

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
    const date = new Date(now);
    setLocalTime(date.toLocaleString());
    setUtcTime(date.toUTCString());
  };

  const handleConvert = () => {
    let ts = parseInt(input);
    if (isNaN(ts)) {
      setLocalTime("Invalid timestamp");
      setUtcTime("Invalid timestamp");
      return;
    }
    // If timestamp is in seconds, convert to ms
    if (ts < 10000000000) {
      ts = ts * 1000;
    }
    const date = new Date(ts);
    setLocalTime(date.toLocaleString());
    setUtcTime(date.toUTCString());
  };

  const copyToClipboard = (text, setCopied) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const seconds = Math.floor(currentTimestamp / 1000);

  return (
    <SharedCard sx={{ p: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Timestamp Converter
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Convert epoch Unix timestamps to human-readable dates and vice-versa.
      </Typography>

      {/* Summary & Stats Banner (Section 12) */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 2,
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
          border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
        }}
      >
        <Stack
          direction="row"
          spacing={4}
          alignItems="center"
          justifyContent="space-between"
          flexWrap="wrap"
          useFlexGap
          rowGap={2}
        >
          <Box sx={{ minWidth: 150 }}>
            <Typography variant="caption" color="text.secondary" display="block" sx={{ fontWeight: 600 }}>
              CURRENT MILLISECONDS (13 DIGITS)
            </Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="h5" fontWeight="600" color="primary.main">
                {currentTimestamp || "Loading..."}
              </Typography>
              <IconButton
                size="small"
                onClick={() => copyToClipboard(currentTimestamp.toString(), setCopiedMs)}
              >
                {copiedMs ? <Check fontSize="inherit" color="success" /> : <ContentCopy fontSize="inherit" />}
              </IconButton>
            </Box>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ display: { xs: "none", sm: "block" } }} />

          <Box sx={{ minWidth: 150 }}>
            <Typography variant="caption" color="text.secondary" display="block" sx={{ fontWeight: 600 }}>
              CURRENT SECONDS (10 DIGITS)
            </Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="h5" fontWeight="600">
                {seconds || "Loading..."}
              </Typography>
              <IconButton
                size="small"
                onClick={() => copyToClipboard(seconds.toString(), setCopiedSec)}
              >
                {copiedSec ? <Check fontSize="inherit" color="success" /> : <ContentCopy fontSize="inherit" />}
              </IconButton>
            </Box>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ display: { xs: "none", md: "block" } }} />

          <SharedButton
            variant="outlined"
            color="primary"
            startIcon={<Sync />}
            onClick={handleGetCurrentTime}
          >
            Use Current Time
          </SharedButton>
        </Stack>
      </Paper>

      {/* Converter Form */}
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
        Convert Epoch Timestamp
      </Typography>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} md={9}>
          <SharedTextField
            label="Timestamp"
            placeholder="e.g. 1732467762000 or 1732467762"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            sx={{ m: 0 }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <SharedButton
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleConvert}
            disabled={!input}
            startIcon={<AccessTime />}
            sx={{ height: 56 }}
          >
            Convert
          </SharedButton>
        </Grid>
      </Grid>

      {/* Results View */}
      {(localTime || utcTime) && (
        <Box
          sx={{
            mt: 4,
            p: 3,
            borderRadius: "6px",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: (theme) => alpha(theme.palette.background.paper, 0.4),
          }}
        >
          {/* Detail View (Section 7 - Grouped Field Panels) */}
          <Box
            sx={{
              borderRadius: "6px",
              border: "1px solid",
              borderColor: "divider",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <Box
              sx={{
                px: 2,
                py: 1.25,
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "text.primary",
                  fontSize: "0.68rem",
                }}
              >
                Conversion Results
              </Typography>
            </Box>

            {/* Body Rows */}
            <Box>
              {/* Row 1: Local Time */}
              <Box
                sx={{
                  display: "flex",
                  px: 2,
                  py: 1.5,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ minWidth: 140, fontWeight: 600, color: "text.secondary" }}
                >
                  Local Time
                </Typography>
                <Typography variant="body2" sx={{ flex: 1, wordBreak: "break-word", fontWeight: 500 }}>
                  {localTime}
                </Typography>
              </Box>

              {/* Row 2: UTC Time */}
              <Box
                sx={{
                  display: "flex",
                  px: 2,
                  py: 1.5,
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ minWidth: 140, fontWeight: 600, color: "text.secondary" }}
                >
                  UTC Time
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    flex: 1,
                    wordBreak: "break-word",
                    fontFamily: "monospace",
                    color: "primary.main",
                  }}
                >
                  {utcTime}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      )}
    </SharedCard>
  );
}
