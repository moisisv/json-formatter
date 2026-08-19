"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Box, useTheme, CircularProgress, Typography, Tooltip, IconButton } from "@mui/material";
import { alpha } from "@mui/material/styles";
import Editor from "@monaco-editor/react";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import {
  Check,
  ContentCopy,
  PlayArrow,
  Compress,
  DataObject,
  DeleteSweep,
  AutoAwesome,
} from "@mui/icons-material";

const SAMPLE_JSON = JSON.stringify(
  {
    appName: "DevSuite Toolkit",
    version: "2.0.0",
    status: "active",
    features: [
      { id: 1, name: "JSON Formatter & Validator", ready: true },
      { id: 2, name: "Base64 Encoder/Decoder", ready: true },
      { id: 3, name: "AES-256 Crypto Tool", ready: true },
      { id: 4, name: "MD5 Hasher", ready: true },
      { id: 5, name: "Markdown Live Previewer", ready: true },
      { id: 6, name: "Unix Epoch Converter", ready: true },
      { id: 7, name: "Text Difference Engine", ready: true },
      { id: 8, name: "Greeklish AI Translator", ready: true }
    ],
    metadata: {
      theme: "glassmorphism",
      author: "moisisv",
      createdTimestamp: 1732467762000,
      tags: ["modern", "classy", "glassy"]
    }
  },
  null,
  2
);

export default function JSONRawView({ jsonText, onChange, onFormat, loadingFormat }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const lineCount = useMemo(() => {
    if (!jsonText) return 0;
    return jsonText.split("\n").length;
  }, [jsonText]);

  const charCount = jsonText ? jsonText.length : 0;

  const handleCopy = () => {
    if (!jsonText) return;
    navigator.clipboard.writeText(jsonText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(jsonText);
      onChange(JSON.stringify(parsed));
    } catch {
      // If not strictly valid, basic whitespace compaction
      const minified = jsonText.replace(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/g, "");
      onChange(minified);
    }
  };

  const handleLoadSample = () => {
    onChange(SAMPLE_JSON);
  };

  const handleClear = () => {
    onChange("");
  };

  if (!mounted) {
    return (
      <SharedCard
        sx={{
          height: "520px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress size={32} />
      </SharedCard>
    );
  }

  return (
    <SharedCard sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Top Glass Toolbar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
          mb: 2,
          pb: 1.5,
          borderBottom: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(15, 23, 42, 0.08)",
        }}
      >
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box display="flex" alignItems="center" gap={1}>
            <DataObject color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1rem" }}>
              Raw JSON Editor
            </Typography>
          </Box>
          <SharedChip
            label={`${lineCount} Lines`}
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

        <Box display="flex" alignItems="center" gap={1}>
          <Tooltip title="Load sample JSON structure">
            <span>
              <SharedButton
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<AutoAwesome />}
                onClick={handleLoadSample}
              >
                Sample
              </SharedButton>
            </span>
          </Tooltip>
          <Tooltip title="Compact JSON by removing all whitespace">
            <span>
              <SharedButton
                variant="outlined"
                color="secondary"
                size="small"
                startIcon={<Compress />}
                onClick={handleMinify}
                disabled={!jsonText}
              >
                Minify
              </SharedButton>
            </span>
          </Tooltip>
          <Tooltip title="Clear editor content">
            <span>
              <SharedButton
                variant="outlined"
                color="inherit"
                size="small"
                startIcon={<DeleteSweep />}
                onClick={handleClear}
                disabled={!jsonText}
              >
                Clear
              </SharedButton>
            </span>
          </Tooltip>
        </Box>
      </Box>

      {/* Editor Frame */}
      <Box
        sx={{
          height: "480px",
          border: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(15, 23, 42, 0.08)",
          borderRadius: "10px",
          overflow: "hidden",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(11, 15, 25, 0.8)"
              : "rgba(255, 255, 255, 0.8)",
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "inset 0 2px 6px 0 rgba(0, 0, 0, 0.4)"
              : "inset 0 2px 6px 0 rgba(0, 0, 0, 0.04)",
          "& .monaco-editor": {
            paddingTop: "8px",
          },
        }}
      >
        <Editor
          height="100%"
          defaultLanguage="json"
          theme={isDark ? "vs-dark" : "light"}
          value={jsonText}
          onChange={(val) => onChange(val || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
            scrollBeyondLastLine: false,
            wordWrap: "on",
            automaticLayout: true,
            tabSize: 2,
            lineNumbersMinChars: 3,
            renderLineHighlight: "all",
          }}
        />
      </Box>

      {/* Bottom Actions */}
      <Box display="flex" justifyContent="flex-end" alignItems="center" gap={2} mt={2.5}>
        <SharedButton
          variant="outlined"
          color="inherit"
          onClick={handleCopy}
          disabled={!jsonText}
          startIcon={copied ? <Check /> : <ContentCopy />}
        >
          {copied ? "Copied to Clipboard!" : "Copy JSON"}
        </SharedButton>

        <SharedButton
          variant="contained"
          color="primary"
          loading={loadingFormat}
          onClick={onFormat}
          disabled={!jsonText.trim()}
          startIcon={<PlayArrow />}
          sx={{ px: 3.5 }}
        >
          Format & Validate
        </SharedButton>
      </Box>
    </SharedCard>
  );
}
