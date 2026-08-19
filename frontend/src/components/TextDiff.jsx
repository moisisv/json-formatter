"use client";

import React, { useState, useMemo } from "react";
import { Box, Typography, Grid, Tooltip } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { alpha } from "@mui/material/styles";
import { CompareArrows, AutoAwesome, Clear, AddCircleOutline, RemoveCircleOutline } from "@mui/icons-material";
import * as Diff from "diff";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";

const SAMPLE_TEXT_1 = `{
  "name": "DevSuite",
  "version": "1.0.0",
  "status": "beta",
  "features": [
    "json-formatter",
    "base64-tool"
  ]
}`;

const SAMPLE_TEXT_2 = `{
  "name": "DevSuite Toolkit",
  "version": "2.0.0",
  "status": "production",
  "features": [
    "json-formatter",
    "base64-tool",
    "crypto-aes",
    "text-diff",
    "greeklish-ai"
  ],
  "theme": "glassmorphism"
}`;

export default function TextDiff() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [text1, setText1] = useState(SAMPLE_TEXT_1);
  const [text2, setText2] = useState(SAMPLE_TEXT_2);
  const [shouldCompare, setShouldCompare] = useState(true);

  const diffResult = useMemo(() => {
    if (!shouldCompare || (!text1 && !text2)) return [];
    return Diff.diffLines(text1, text2);
  }, [text1, text2, shouldCompare]);

  const diffStats = useMemo(() => {
    let added = 0;
    let removed = 0;
    let unchanged = 0;
    diffResult.forEach((part) => {
      const count = part.count || (part.value ? part.value.split("\n").length - 1 || 1 : 0);
      if (part.added) added += count;
      else if (part.removed) removed += count;
      else unchanged += count;
    });
    return { added, removed, unchanged };
  }, [diffResult]);

  const handleCompare = () => {
    setShouldCompare(true);
  };

  const handleLoadSample = () => {
    setText1(SAMPLE_TEXT_1);
    setText2(SAMPLE_TEXT_2);
    setShouldCompare(true);
  };

  const handleClear = () => {
    setText1("");
    setText2("");
    setShouldCompare(false);
  };

  return (
    <SharedCard sx={{ p: { xs: 2.5, sm: 4 } }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
          mb: 2.5,
          pb: 1.5,
          borderBottom: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(15, 23, 42, 0.08)",
        }}
      >
        <Box display="flex" alignItems="center" gap={1.25}>
          <CompareArrows color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Text & Code Diff Engine
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <SharedButton
            variant="outlined"
            size="small"
            startIcon={<AutoAwesome />}
            onClick={handleLoadSample}
          >
            Sample Diff
          </SharedButton>
          <SharedButton
            variant="outlined"
            color="inherit"
            size="small"
            startIcon={<Clear />}
            onClick={handleClear}
            disabled={!text1 && !text2}
          >
            Clear
          </SharedButton>
        </Box>
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Compare two text blocks, JSON payloads, or code snippets side-by-side to highlight added, removed, and modified lines.
      </Typography>

      {/* Side-by-Side Input Grid */}
      <Grid container spacing={2.5}>
        <Grid item xs={12} md={6}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "text.secondary",
              mb: 1,
              display: "block",
              fontSize: "0.72rem",
            }}
          >
            Original Version (Baseline)
          </Typography>
          <SharedTextField
            multiline
            minRows={8}
            maxRows={16}
            placeholder="Paste original text or code here..."
            value={text1}
            onChange={(e) => {
              setText1(e.target.value);
              setShouldCompare(true);
            }}
            margin="none"
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.85rem",
              },
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "text.secondary",
              mb: 1,
              display: "block",
              fontSize: "0.72rem",
            }}
          >
            Modified Version (Target)
          </Typography>
          <SharedTextField
            multiline
            minRows={8}
            maxRows={16}
            placeholder="Paste modified text or code here..."
            value={text2}
            onChange={(e) => {
              setText2(e.target.value);
              setShouldCompare(true);
            }}
            margin="none"
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.85rem",
              },
            }}
          />
        </Grid>
      </Grid>

      {/* Compare Button */}
      <Box display="flex" justifyContent="flex-end" mt={2.5} mb={3}>
        <SharedButton
          variant="contained"
          color="primary"
          onClick={handleCompare}
          disabled={!text1 && !text2}
          startIcon={<CompareArrows />}
          sx={{ px: 3.5 }}
        >
          Compare Text
        </SharedButton>
      </Box>

      {/* Diff Result View */}
      {diffResult.length > 0 && (
        <Box sx={{ mt: 3 }}>
          {/* Stats Bar */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1.5,
              mb: 1.5,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "text.secondary",
                fontSize: "0.72rem",
              }}
            >
              Diff Output
            </Typography>

            <Box display="flex" alignItems="center" gap={1}>
              <SharedChip
                label={`+${diffStats.added} Additions`}
                color="success"
                size="small"
                icon={<AddCircleOutline />}
              />
              <SharedChip
                label={`-${diffStats.removed} Deletions`}
                color="error"
                size="small"
                icon={<RemoveCircleOutline />}
              />
              <SharedChip
                label={`${diffStats.unchanged} Unchanged`}
                color="primary"
                size="small"
              />
            </Box>
          </Box>

          {/* Diff Box */}
          <Box
            sx={{
              p: 2,
              border: "1px solid",
              borderColor: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(255, 255, 255, 0.08)"
                  : "rgba(15, 23, 42, 0.08)",
              borderRadius: "10px",
              bgcolor: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(11, 15, 25, 0.75)"
                  : "rgba(255, 255, 255, 0.75)",
              backdropFilter: "blur(16px)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.8rem",
              lineHeight: 1.6,
              whiteSpace: "pre-wrap",
              overflowY: "auto",
              maxHeight: "520px",
              boxShadow: (theme) =>
                theme.palette.mode === "dark"
                  ? "inset 0 2px 6px 0 rgba(0, 0, 0, 0.3)"
                  : "inset 0 2px 6px 0 rgba(0, 0, 0, 0.03)",
              "&::-webkit-scrollbar": {
                width: "6px",
                height: "6px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: (theme) => alpha(theme.palette.text.disabled, 0.2),
                borderRadius: "3px",
              },
            }}
          >
            {diffResult.map((part, index) => {
              const color = part.added
                ? theme.palette.success.main
                : part.removed
                ? theme.palette.error.main
                : theme.palette.text.secondary;

              const bg = part.added
                ? alpha(theme.palette.success.main, 0.12)
                : part.removed
                ? alpha(theme.palette.error.main, 0.12)
                : "transparent";

              const borderLeft = part.added
                ? `3px solid ${theme.palette.success.main}`
                : part.removed
                ? `3px solid ${theme.palette.error.main}`
                : `3px solid transparent`;

              const prefix = part.added ? "+ " : part.removed ? "- " : "  ";

              return (
                <Box
                  key={index}
                  component="span"
                  sx={{
                    color,
                    bgcolor: bg,
                    borderLeft,
                    display: "block",
                    pl: 1.5,
                    py: 0.35,
                    borderRadius: "2px",
                    fontFamily: "inherit",
                    position: "relative",
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      userSelect: "none",
                      fontWeight: 700,
                      opacity: 0.6,
                      mr: 1,
                      fontFamily: "inherit",
                    }}
                  >
                    {prefix}
                  </Typography>
                  {part.value}
                </Box>
              );
            })}
          </Box>
        </Box>
      )}
    </SharedCard>
  );
}
