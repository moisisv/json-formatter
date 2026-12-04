"use client";

import React, { useState, useMemo } from "react";
import { Box, Typography, Grid } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  CompareArrows,
  AutoAwesome,
  Clear,
  AddCircleOutline,
  RemoveCircleOutline,
} from "@mui/icons-material";
import * as Diff from "diff";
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
  "theme": "steel-blue"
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
    <Box>
      <SharedPageHeader
        title="Text & Code Diff Engine"
        description="Compare two text blocks, JSON payloads, or code snippets side-by-side to highlight line-level deltas."
        icon={<CompareArrows />}
        actions={
          <>
            <SharedButton
              variant="outlined"
              color="primary"
              size="toolbar"
              startIcon={<AutoAwesome sx={{ fontSize: 15 }} />}
              onClick={handleLoadSample}
            >
              Sample Diff
            </SharedButton>
            <SharedButton
              variant="outlined"
              color="inherit"
              size="toolbar"
              startIcon={<Clear sx={{ fontSize: 15 }} />}
              onClick={handleClear}
              disabled={!text1 && !text2}
            >
              Clear
            </SharedButton>
          </>
        }
      />

      <SharedCard sx={{ p: { xs: 2, sm: 3 } }}>
        {/* Side-by-Side Input Grid */}
        <Grid container spacing={2.5}>
          <Grid item xs={12} md={6}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                letterSpacing: "0.06em",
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
                  fontFamily: FONT_FAMILIES.mono,
                  fontSize: "0.84rem",
                },
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                letterSpacing: "0.06em",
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
                  fontFamily: FONT_FAMILIES.mono,
                  fontSize: "0.84rem",
                },
              }}
            />
          </Grid>
        </Grid>

        {/* Compare Button */}
        <Box display="flex" justifyContent="flex-end" mt={2} mb={2.5}>
          <SharedButton
            variant="contained"
            color="primary"
            onClick={() => setShouldCompare(true)}
            disabled={!text1 && !text2}
            startIcon={<CompareArrows sx={{ fontSize: 17 }} />}
          >
            Compare Text
          </SharedButton>
        </Box>

        {/* Diff Result View */}
        {diffResult.length > 0 && (
          <Box sx={{ mt: 2 }}>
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
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "text.secondary",
                  fontSize: "0.72rem",
                }}
              >
                Diff Output
              </Typography>

              <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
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
                  color="neutral"
                  size="small"
                />
              </Box>
            </Box>

            <Box
              className="custom-scrollbar"
              sx={{
                p: 2,
                border: "1px solid",
                borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
                borderRadius: UI_RADIUS.control,
                bgcolor: isDark ? UI_COLORS.input : "#F8FAFC",
                fontFamily: FONT_FAMILIES.mono,
                fontSize: "0.8rem",
                lineHeight: 1.6,
                whiteSpace: "pre-wrap",
                overflowY: "auto",
                maxHeight: 500,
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
                  : "3px solid transparent";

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
                      py: 0.25,
                      borderRadius: "2px",
                      fontFamily: "inherit",
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        userSelect: "none",
                        fontWeight: 700,
                        opacity: 0.65,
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
    </Box>
  );
}
