"use client";

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SharedTextField from "./SharedTextField";
import SharedCard from "./SharedCard";

export default function MarkdownPreviewer() {
  const [text, setText] = useState("");

  return (
    <SharedCard sx={{ p: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Markdown Previewer
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Write markdown text on the left and preview its rich formatted layout on the right.
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Editor Side */}
        <Box sx={{ flex: 1 }}>
          <SharedTextField
            label="Markdown Input"
            multiline
            minRows={12}
            maxRows={24}
            placeholder="Type your markdown here (supports GitHub flavored markdown)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </Box>

        {/* Preview Side */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            mt: { xs: 0, md: 2 },
          }}
        >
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
            Preview Output
          </Typography>
          <Box
            sx={{
              flex: 1,
              p: 3,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "6px",
              bgcolor: (theme) => alpha(theme.palette.background.paper, 0.4),
              minHeight: 300,
              overflowY: "auto",
              maxHeight: { md: 540 },
              "&::-webkit-scrollbar": {
                width: "6px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: (theme) => alpha(theme.palette.text.disabled, 0.2),
                borderRadius: "3px",
              },
              // Markdown Content Styles
              "& h1, & h2, & h3, & h4, & h5, & h6": {
                color: "text.primary",
                fontWeight: 600,
                mt: 2,
                mb: 1,
              },
              "& h1": { fontSize: "1.5rem", borderBottom: "1px solid", borderColor: "divider", pb: 1 },
              "& h2": { fontSize: "1.25rem" },
              "& h3": { fontSize: "1.1rem" },
              "& p, & li": {
                color: "text.secondary",
                fontSize: "0.9375rem",
                lineHeight: 1.6,
                mb: 1.5,
              },
              "& code": {
                fontFamily: "monospace",
                px: 0.6,
                py: 0.2,
                borderRadius: "4px",
                bgcolor: (theme) => alpha(theme.palette.text.primary, 0.08),
                color: "primary.main",
                fontSize: "0.85em",
              },
              "& pre": {
                p: 2,
                borderRadius: "6px",
                bgcolor: (theme) => alpha(theme.palette.text.primary, 0.04),
                overflowX: "auto",
                border: "1px solid",
                borderColor: "divider",
                "& code": {
                  bgcolor: "transparent",
                  p: 0,
                  color: "text.primary",
                },
              },
              "& table": {
                width: "100%",
                borderCollapse: "collapse",
                my: 2,
              },
              "& th, & td": {
                border: "1px solid",
                borderColor: "divider",
                p: 1,
                fontSize: "0.875rem",
              },
              "& th": {
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
                fontWeight: 600,
              },
              "& blockquote": {
                borderLeft: "4px solid",
                borderColor: "primary.main",
                pl: 2,
                my: 2,
                color: "text.secondary",
                fontStyle: "italic",
              },
            }}
          >
            {text ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
            ) : (
              <Typography variant="body2" color="text.disabled" sx={{ fontStyle: "italic" }}>
                Markdown output will be rendered here...
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </SharedCard>
  );
}
