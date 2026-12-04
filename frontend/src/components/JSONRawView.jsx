"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Box, useTheme, CircularProgress, Tooltip } from "@mui/material";
import Editor from "@monaco-editor/react";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import SharedPageHeader from "./SharedPageHeader";
import {
  Check,
  ContentCopy,
  PlayArrow,
  Compress,
  DataObject,
  DeleteSweep,
  AutoAwesome,
  History,
} from "@mui/icons-material";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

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
      { id: 8, name: "Greeklish AI Translator", ready: true },
    ],
    metadata: {
      theme: "steel-blue",
      author: "moisisv",
      createdTimestamp: 1732467762000,
      tags: ["enterprise", "observability", "high-density"],
    },
  },
  null,
  2
);

export default function JSONRawView({
  jsonText,
  onChange,
  onFormat,
  loadingFormat,
  onOpenHistory,
  historyCount = 0,
}) {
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
      const minified = jsonText.replace(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/g, "");
      onChange(minified);
    }
  };

  const handleEditorWillMount = (monaco) => {
    monaco.editor.defineTheme("steel-blue-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": UI_COLORS.input,
        "editor.foreground": UI_COLORS.text,
        "editor.lineHighlightBackground": UI_COLORS.surface,
        "editorLineNumber.foreground": UI_COLORS.textMuted,
        "editorLineNumber.activeForeground": UI_COLORS.text,
        "editor.selectionBackground": "#3568C444",
        "editorCursor.foreground": UI_COLORS.interactive,
      },
    });
  };

  return (
    <Box>
      <SharedPageHeader
        title="Raw JSON Formatter & Validator"
        description="Paste, inspect, minify, or format JSON payloads with server-side validation and automatic history."
        icon={<DataObject />}
        actions={
          <>
            <SharedChip label={`${lineCount} Lines`} size="small" color="primary" />
            <SharedChip label={`${charCount} Chars`} size="small" color="neutral" />
            {historyCount > 0 && onOpenHistory && (
              <SharedButton
                variant="outlined"
                color="inherit"
                size="toolbar"
                startIcon={<History sx={{ fontSize: 15 }} />}
                onClick={onOpenHistory}
              >
                History ({historyCount})
              </SharedButton>
            )}
          </>
        }
      />

      <SharedCard sx={{ p: { xs: 2, sm: 2.5 } }}>
        {/* Compact Toolbar */}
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
            borderColor: "divider",
          }}
        >
          <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
            <Tooltip title="Load sample JSON payload">
              <span>
                <SharedButton
                  variant="outlined"
                  color="primary"
                  size="toolbar"
                  startIcon={<AutoAwesome sx={{ fontSize: 15 }} />}
                  onClick={() => onChange(SAMPLE_JSON)}
                >
                  Sample
                </SharedButton>
              </span>
            </Tooltip>
            <Tooltip title="Compact JSON by stripping whitespace">
              <span>
                <SharedButton
                  variant="outlined"
                  color="inherit"
                  size="toolbar"
                  startIcon={<Compress sx={{ fontSize: 15 }} />}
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
                  size="toolbar"
                  startIcon={<DeleteSweep sx={{ fontSize: 15 }} />}
                  onClick={() => onChange("")}
                  disabled={!jsonText}
                >
                  Clear
                </SharedButton>
              </span>
            </Tooltip>
          </Box>

          <Box display="flex" alignItems="center" gap={1.25}>
            <SharedButton
              variant="outlined"
              color="inherit"
              size="toolbar"
              onClick={handleCopy}
              disabled={!jsonText}
              startIcon={copied ? <Check sx={{ fontSize: 15 }} /> : <ContentCopy sx={{ fontSize: 15 }} />}
            >
              {copied ? "Copied!" : "Copy JSON"}
            </SharedButton>

            <SharedButton
              variant="contained"
              color="primary"
              size="toolbar"
              loading={loadingFormat}
              onClick={onFormat}
              disabled={!jsonText.trim()}
              startIcon={<PlayArrow sx={{ fontSize: 16 }} />}
            >
              Format & Validate
            </SharedButton>
          </Box>
        </Box>

        {/* Monaco Editor Frame */}
        <Box
          sx={{
            height: 490,
            border: "1px solid",
            borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
            borderRadius: UI_RADIUS.control,
            overflow: "hidden",
            bgcolor: isDark ? UI_COLORS.input : LIGHT_COLORS.input,
            "& .monaco-editor": {
              paddingTop: "8px",
            },
          }}
        >
          {!mounted ? (
            <Box
              sx={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CircularProgress size={28} />
            </Box>
          ) : (
            <Editor
              height="100%"
              defaultLanguage="json"
              beforeMount={handleEditorWillMount}
              theme={isDark ? "steel-blue-dark" : "light"}
              value={jsonText}
              onChange={(val) => onChange(val || "")}
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                fontFamily: FONT_FAMILIES.mono,
                scrollBeyondLastLine: false,
                wordWrap: "on",
                automaticLayout: true,
                tabSize: 2,
                lineNumbersMinChars: 3,
                renderLineHighlight: "all",
              }}
            />
          )}
        </Box>
      </SharedCard>
    </Box>
  );
}
