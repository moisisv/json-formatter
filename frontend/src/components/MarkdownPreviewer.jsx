"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { Box, Typography, Tooltip } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Article,
  Code,
  TableChart,
  FormatQuote,
  Checklist,
  AutoAwesome,
  Check,
  Clear,
} from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import SharedButton from "./SharedButton";
import SharedPageHeader from "./SharedPageHeader";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

const SAMPLE_MARKDOWN = `# DevSuite Markdown Previewer

A **high-density**, live Markdown rendering environment with full **GitHub Flavored Markdown (GFM)** support.

## Key Features

- [x] Full **GFM table** formatting
- [x] Interactive task checklists
- [x] Syntax-styled code blocks
- [x] Clean Steel Blue & Slate typography

### Code Example

\`\`\`javascript
// Decrypt AES Payload
const decrypted = CryptoJS.AES.decrypt(cipherText, secretKey).toString(CryptoJS.enc.Utf8);
console.log("Result:", JSON.parse(decrypted));
\`\`\`

### Comparison Matrix

| Utility | Status | Latency |
| :--- | :---: | :--- |
| **JSON Formatter** | Active | *Instant (<10ms)* |
| **Base64 Converter** | Active | *Instant (<5ms)* |
| **Greeklish AI** | Active | *~800ms (LLM)* |

> "Simplicity is prerequisite for reliability." — Edsger W. Dijkstra
`;

/**
 * Unescapes JSON string escape sequences (\n, \r\n, \r, \t, \", \\, \/, \uXXXX)
 * in a single pass so pasted JSON string values render as proper Markdown.
 */
function unescapeJsonString(value) {
  return value.replace(
    /\\r\\n|\\([\\"/nrt]|u[0-9a-fA-F]{4})/g,
    (match, escaped) => {
      if (match === "\\r\\n") return "\n";
      switch (escaped) {
        case "n":
          return "\n";
        case "r":
          return "\n";
        case "t":
          return "\t";
        case '"':
          return '"';
        case "\\":
          return "\\";
        case "/":
          return "/";
        default:
          if (escaped.startsWith("u")) {
            return String.fromCharCode(parseInt(escaped.slice(1), 16));
          }
          return match;
      }
    }
  );
}

export default function MarkdownPreviewer() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [text, setText] = useState(SAMPLE_MARKDOWN);
  const [unescaped, setUnescaped] = useState(false);
  const feedbackTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const wordCount = useMemo(() => {
    if (!text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  }, [text]);

  const charCount = text.length;

  const insertSnippet = (snippet) => {
    setText((prev) => (prev ? prev + "\n\n" + snippet : snippet));
  };

  const handleUnescapeJson = () => {
    if (!text) return;
    const fixed = unescapeJsonString(text);
    if (fixed !== text) {
      setText(fixed);
      setUnescaped(true);
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
      feedbackTimerRef.current = setTimeout(() => setUnescaped(false), 1500);
    }
  };

  return (
    <Box>
      <SharedPageHeader
        title="Markdown Live Previewer"
        description="Edit GitHub Flavored Markdown with real-time rendered output and JSON string unescaping."
        icon={<Article />}
        actions={
          <>
            <SharedChip label={`${wordCount} Words`} size="small" color="primary" />
            <SharedChip label={`${charCount} Chars`} size="small" color="neutral" />
          </>
        }
      />

      <SharedCard sx={{ p: { xs: 2, sm: 2.5 } }}>
        {/* Toolbar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
            mb: 2.5,
            pb: 1.5,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
            <SharedButton
              variant="outlined"
              color="inherit"
              size="toolbar"
              startIcon={<TableChart sx={{ fontSize: 15 }} />}
              onClick={() =>
                insertSnippet("| Header 1 | Header 2 |\n| :--- | :--- |\n| Value 1 | Value 2 |")
              }
            >
              Table
            </SharedButton>
            <SharedButton
              variant="outlined"
              color="inherit"
              size="toolbar"
              startIcon={<Code sx={{ fontSize: 15 }} />}
              onClick={() => insertSnippet("```javascript\nconst hello = 'world';\n```")}
            >
              Code
            </SharedButton>
            <SharedButton
              variant="outlined"
              color="inherit"
              size="toolbar"
              startIcon={<Checklist sx={{ fontSize: 15 }} />}
              onClick={() => insertSnippet("- [ ] Task item 1\n- [x] Completed task")}
            >
              Checklist
            </SharedButton>
            <SharedButton
              variant="outlined"
              color="inherit"
              size="toolbar"
              startIcon={<FormatQuote sx={{ fontSize: 15 }} />}
              onClick={() => insertSnippet("> Important quote or note here")}
            >
              Quote
            </SharedButton>
          </Box>

          <Box display="flex" alignItems="center" gap={1}>
            <Tooltip title='Convert JSON escape sequences (\n, \", \t, \\) to real characters'>
              <span>
                <SharedButton
                  variant="outlined"
                  color={unescaped ? "success" : "primary"}
                  size="toolbar"
                  startIcon={unescaped ? <Check sx={{ fontSize: 15 }} /> : <AutoAwesome sx={{ fontSize: 15 }} />}
                  onClick={handleUnescapeJson}
                  disabled={!text}
                >
                  {unescaped ? "Unescaped!" : "Unescape JSON"}
                </SharedButton>
              </span>
            </Tooltip>
            <SharedButton
              variant="outlined"
              color="inherit"
              size="toolbar"
              startIcon={<Clear sx={{ fontSize: 15 }} />}
              onClick={() => setText("")}
              disabled={!text}
            >
              Clear
            </SharedButton>
          </Box>
        </Box>

        {/* Editor & Preview Split View */}
        <Box
          sx={{
            display: "flex",
            gap: 2.5,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* Editor Side */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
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
              Markdown Input
            </Typography>
            <SharedTextField
              multiline
              minRows={16}
              maxRows={24}
              placeholder="Type your markdown here (supports GitHub flavored markdown)..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              margin="none"
              sx={{
                "& .MuiInputBase-input": {
                  fontFamily: FONT_FAMILIES.mono,
                  fontSize: "0.84rem",
                  lineHeight: 1.6,
                },
              }}
            />
          </Box>

          {/* Preview Side */}
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
            }}
          >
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
              Live Rendered Output
            </Typography>
            <Box
              className="custom-scrollbar"
              sx={{
                flex: 1,
                p: 2.5,
                border: "1px solid",
                borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
                borderRadius: UI_RADIUS.control,
                bgcolor: isDark ? UI_COLORS.input : "#FFFFFF",
                minHeight: 372,
                overflowY: "auto",
                maxHeight: { md: 580 },
                "& h1, & h2, & h3, & h4, & h5, & h6": {
                  color: "text.primary",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  mt: 2.25,
                  mb: 1,
                  "&:first-of-type": { mt: 0 },
                },
                "& h1": {
                  fontSize: "1.4rem",
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  pb: 0.75,
                },
                "& h2": { fontSize: "1.15rem" },
                "& h3": { fontSize: "1rem" },
                "& p, & li": {
                  color: "text.secondary",
                  fontSize: "0.9rem",
                  lineHeight: 1.65,
                  mb: 1.25,
                },
                "& a": {
                  color: isDark ? UI_COLORS.interactive : "primary.main",
                  textDecoration: "none",
                  fontWeight: 500,
                  "&:hover": { textDecoration: "underline" },
                },
                "& code": {
                  fontFamily: FONT_FAMILIES.mono,
                  px: 0.75,
                  py: 0.2,
                  borderRadius: "4px",
                  bgcolor: isDark ? "rgba(33, 43, 57, 0.9)" : "#F1F5F9",
                  color: isDark ? UI_COLORS.text : "#0F172A",
                  fontSize: "0.82em",
                  border: "1px solid",
                  borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
                },
                "& pre": {
                  p: 2,
                  borderRadius: UI_RADIUS.control,
                  bgcolor: isDark ? UI_COLORS.sidebar : "#F8FAFC",
                  overflowX: "auto",
                  border: "1px solid",
                  borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
                  my: 1.75,
                  "& code": {
                    bgcolor: "transparent",
                    p: 0,
                    border: "none",
                    color: "text.primary",
                  },
                },
                "& table": {
                  width: "100%",
                  borderCollapse: "separate",
                  borderSpacing: 0,
                  my: 2,
                  borderRadius: UI_RADIUS.panel,
                  overflow: "hidden",
                  border: "1px solid",
                  borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
                },
                "& th, & td": {
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  px: 1.5,
                  py: 1,
                  fontSize: "0.84rem",
                },
                "& tr:last-child td": {
                  borderBottom: "none",
                },
                "& th": {
                  bgcolor: isDark ? UI_COLORS.raised : "#F8FAFC",
                  fontWeight: 600,
                  fontSize: "0.72rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "text.secondary",
                },
                "& blockquote": {
                  borderLeft: "3px solid",
                  borderColor: "primary.main",
                  pl: 2,
                  py: 0.5,
                  my: 1.75,
                  color: "text.secondary",
                  fontStyle: "italic",
                  bgcolor: alpha(theme.palette.primary.main, 0.06),
                  borderRadius: "0 6px 6px 0",
                },
              }}
            >
              {text ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
              ) : (
                <Typography variant="body2" color="text.disabled" sx={{ fontStyle: "italic" }}>
                  Markdown output will be rendered here in real time...
                </Typography>
              )}
            </Box>
          </Box>
        </Box>
      </SharedCard>
    </Box>
  );
}
