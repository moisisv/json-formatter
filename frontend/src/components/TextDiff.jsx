"use client";

import React, { useState, useMemo } from "react";
import { Box, Typography, Grid } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { alpha } from "@mui/material/styles";
import { CompareArrows } from "@mui/icons-material";
import * as Diff from "diff";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";

export default function TextDiff() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [shouldCompare, setShouldCompare] = useState(false);

  const diffResult = useMemo(() => {
    if (!shouldCompare || (!text1 && !text2)) return [];
    return Diff.diffLines(text1, text2);
  }, [text1, text2, shouldCompare]);

  const handleCompare = () => {
    setShouldCompare(true);
  };

  const handleText1Change = (e) => {
    setText1(e.target.value);
    setShouldCompare(false);
  };

  const handleText2Change = (e) => {
    setText2(e.target.value);
    setShouldCompare(false);
  };

  return (
    <SharedCard sx={{ p: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Text Diff Tool
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Compare two text blocks to see additions, modifications, and deletions.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <SharedTextField
            label="Original Text"
            multiline
            minRows={8}
            maxRows={16}
            placeholder="Paste the original text here..."
            value={text1}
            onChange={handleText1Change}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <SharedTextField
            label="Modified Text"
            multiline
            minRows={8}
            maxRows={16}
            placeholder="Paste the modified text here..."
            value={text2}
            onChange={handleText2Change}
          />
        </Grid>
      </Grid>

      <Box display="flex" justifyContent="flex-end" mt={2} mb={3}>
        <SharedButton
          variant="contained"
          color="primary"
          onClick={handleCompare}
          disabled={!text1 && !text2}
          startIcon={<CompareArrows />}
        >
          Compare Text
        </SharedButton>
      </Box>

      {diffResult.length > 0 && (
        <Box sx={{ mt: 2 }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "text.secondary",
              mb: 1.5,
              display: "block",
            }}
          >
            Diff Output
          </Typography>
          <Box
            sx={{
              p: 2,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "6px",
              bgcolor: (theme) =>
                theme.palette.mode === "dark"
                  ? alpha(theme.palette.background.paper, 0.6)
                  : alpha(theme.palette.action.hover, 0.4),
              fontFamily: "monospace",
              fontSize: "0.775rem", // Monospace size from Section 9
              lineHeight: 1.6,
              whiteSpace: "pre-wrap",
              overflowY: "auto",
              maxHeight: "500px",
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
                ? alpha(theme.palette.success.main, 0.08)
                : part.removed
                ? alpha(theme.palette.error.main, 0.08)
                : "transparent";

              const borderLeft = part.added
                ? `3px solid ${theme.palette.success.main}`
                : part.removed
                ? `3px solid ${theme.palette.error.main}`
                : `3px solid transparent`;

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
                    fontFamily: "inherit",
                  }}
                >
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
