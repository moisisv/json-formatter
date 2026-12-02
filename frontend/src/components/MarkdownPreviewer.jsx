"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { Box, Typography, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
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

const SAMPLE_MARKDOWN = `# Modern Glassy Markdown Previewer ✨

A **high-performance**, live Markdown rendering environment with full **GitHub Flavored Markdown (GFM)** support.

## Key Features

- [x] Full **GFM table** formatting
- [x] Interactive task checklists
- [x] Syntax-styled code blocks
- [x] Glassmorphic blockquotes and callouts

### Code Example

\`\`\`javascript
// Decrypt AES Payload
const decrypted = CryptoJS.AES.decrypt(cipherText, secretKey).toString(CryptoJS.enc.Utf8);
console.log("Result:", JSON.parse(decrypted));
\`\`\`

### Comparison Matrix

| Utility | Status | Latency |
| :--- | :---: | :--- |
| **JSON Formatter** | 🟢 Active | *Instant (<10ms)* |
| **Base64 Converter** | 🟢 Active | *Instant (<5ms)* |
| **Greeklish AI** | 🟢 Active | *~800ms (LLM)* |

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
    <SharedCard sx={{ p: { xs: 2.5, sm: 4 } }}>
      {/* Header Bar */}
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
        <Box display="flex" alignItems="center" gap={1.5}>
          <Article color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Markdown Live Previewer
          </Typography>
          <SharedChip
            label={`${wordCount} Words`}
            size="small"
            color="primary"
            sx={{ height: 22, fontSize: "0.68rem" }}
          />
          <SharedChip
            label={`${charCount} Characters`}
            size="small"
            color="secondary"
            sx={{ height: 22, fontSize: "0.68rem" }}
          />
        </Box>

        {/* Quick Snippet Inserts */}
        <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
          <SharedButton
            variant="outlined"
            size="small"
            startIcon={<TableChart />}
            onClick={() =>
              insertSnippet("| Header 1 | Header 2 |\n| :--- | :--- |\n| Value 1 | Value 2 |")
            }
          >
            Table
          </SharedButton>
          <SharedButton
            variant="outlined"
            size="small"
            startIcon={<Code />}
            onClick={() => insertSnippet("```javascript\nconst hello = 'world';\n```")}
          >
            Code
          </SharedButton>
          <SharedButton
            variant="outlined"
            size="small"
            startIcon={<Checklist />}
            onClick={() => insertSnippet("- [ ] Task item 1\n- [x] Completed task")}
          >
            Checklist
          </SharedButton>
          <SharedButton
            variant="outlined"
            size="small"
            startIcon={<FormatQuote />}
            onClick={() => insertSnippet("> Important quote or note here")}
          >
            Quote
          </SharedButton>
          <Tooltip title='Convert JSON escape sequences (\n, \", \t, \\) to real characters'>
            <span>
              <SharedButton
                variant="outlined"
                color={unescaped ? "success" : "primary"}
                size="small"
                startIcon={unescaped ? <Check /> : <AutoAwesome />}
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
            size="small"
            startIcon={<Clear />}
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
          gap: 3,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Editor Side */}
        <Box sx={{ flex: 1 }}>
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
            Markdown Input
          </Typography>
          <SharedTextField
            multiline
            minRows={14}
            maxRows={24}
            placeholder="Type your markdown here (supports GitHub flavored markdown)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            margin="none"
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.85rem",
                lineHeight: 1.6,
              },
            }}
          />
        </Box>

        {/* Preview Side */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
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
            Live Rendered Output
          </Typography>
          <Box
            sx={{
              flex: 1,
              p: 3,
              border: "1px solid",
              borderColor: (theme) =>
                theme.palette.mode === "dark"
                  ? "#1e293b"
                  : "rgba(15, 23, 42, 0.08)",
              borderRadius: "8px",
              bgcolor: (theme) =>
                theme.palette.mode === "dark"
                  ? "#080c17"
                  : "rgba(255, 255, 255, 0.7)",
              backdropFilter: "blur(16px)",
              minHeight: 350,
              overflowY: "auto",
              maxHeight: { md: 560 },
              boxShadow: (theme) =>
                theme.palette.mode === "dark"
                  ? "inset 0 2px 6px 0 rgba(0, 0, 0, 0.4)"
                  : "inset 0 2px 6px 0 rgba(0, 0, 0, 0.03)",
              "&::-webkit-scrollbar": {
                width: "6px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#1e293b",
                borderRadius: "3px",
              },
              // Markdown Elements Typography
              "& h1, & h2, & h3, & h4, & h5, & h6": {
                color: "text.primary",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                mt: 2.5,
                mb: 1.25,
                "&:first-of-type": { mt: 0 },
              },
              "& h1": {
                fontSize: "1.5rem",
                borderBottom: "1px solid",
                borderColor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "#1e293b"
                    : "rgba(15, 23, 42, 0.1)",
                pb: 1,
              },
              "& h2": { fontSize: "1.25rem" },
              "& h3": { fontSize: "1.1rem" },
              "& p, & li": {
                color: "text.secondary",
                fontSize: "0.9375rem",
                lineHeight: 1.7,
                mb: 1.5,
              },
              "& a": {
                color: "primary.main",
                textDecoration: "none",
                fontWeight: 600,
                "&:hover": { textDecoration: "underline" },
              },
              "& code": {
                fontFamily: "'JetBrains Mono', monospace",
                px: 0.8,
                py: 0.25,
                borderRadius: "4px",
                bgcolor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(59, 130, 246, 0.14)"
                    : "rgba(37, 99, 235, 0.08)",
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#60a5fa" : "#2563eb",
                fontSize: "0.85em",
                border: "1px solid",
                borderColor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(59, 130, 246, 0.25)"
                    : "rgba(37, 99, 235, 0.15)",
              },
              "& pre": {
                p: 2.5,
                borderRadius: "8px",
                bgcolor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "#060811"
                    : "rgba(15, 23, 42, 0.04)",
                overflowX: "auto",
                border: "1px solid",
                borderColor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "#1e293b"
                    : "rgba(15, 23, 42, 0.08)",
                my: 2,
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
                my: 2.5,
                borderRadius: "6px",
                overflow: "hidden",
                border: "1px solid",
                borderColor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "#1e293b"
                    : "rgba(15, 23, 42, 0.08)",
              },
              "& th, & td": {
                borderBottom: "1px solid",
                borderColor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "#1e293b"
                    : "rgba(15, 23, 42, 0.06)",
                p: 1.5,
                fontSize: "0.875rem",
              },
              "& th": {
                bgcolor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(30, 41, 59, 0.6)"
                    : "rgba(37, 99, 235, 0.06)",
                fontWeight: 700,
                color: "text.primary",
              },
              "& blockquote": {
                borderLeft: "4px solid",
                borderColor: "primary.main",
                pl: 2.5,
                py: 0.5,
                my: 2,
                color: "text.secondary",
                fontStyle: "italic",
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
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
  );
}
