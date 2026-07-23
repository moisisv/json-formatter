"use client";

import React, { useState, useEffect } from "react";
import { Box, useTheme, CircularProgress } from "@mui/material";
import Editor from "@monaco-editor/react";
import SharedButton from "./SharedButton";
import { Check, ContentCopy, PlayArrow } from "@mui/icons-material";

export default function JSONRawView({ jsonText, onChange, onFormat, loadingFormat }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  if (!mounted) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{
          height: "480px",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: "6px",
          bgcolor: (theme) => theme.palette.background.paper,
        }}
      >
        <CircularProgress size={32} />
      </Box>
    );
  }

  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <Box
        sx={{
          height: "480px",
          border: "1px solid",
          borderColor: (theme) => theme.palette.divider,
          borderRadius: "6px",
          overflow: "hidden",
          bgcolor: (theme) => theme.palette.background.paper,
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
            fontFamily: "monospace",
            scrollBeyondLastLine: false,
            wordWrap: "on",
            automaticLayout: true,
          }}
        />
      </Box>
      <Box display="flex" justifyContent="flex-end" gap={2}>
        <SharedButton
          variant="contained"
          color="primary"
          loading={loadingFormat}
          onClick={onFormat}
          startIcon={<PlayArrow />}
        >
          Format JSON
        </SharedButton>
        <SharedButton
          variant="outlined"
          color="inherit"
          onClick={handleCopy}
          startIcon={copied ? <Check /> : <ContentCopy />}
        >
          {copied ? "Copied!" : "Copy JSON"}
        </SharedButton>
      </Box>
    </Box>
  );
}
