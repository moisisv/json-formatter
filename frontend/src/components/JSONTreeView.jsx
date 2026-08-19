"use client";

import React, { useState, useEffect } from "react";
import { Box, Alert, CircularProgress, useTheme, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import dynamic from "next/dynamic";
import { AccountTree, Check, ContentCopy, InfoOutlined } from "@mui/icons-material";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import SharedButton from "./SharedButton";

const ReactJson = dynamic(() => import("react-json-view"), {
  ssr: false,
  loading: () => <CircularProgress size={24} />,
});

export default function JSONTreeView({ parsedJson }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [mounted, setMounted] = useState(false);
  const [collapseDepth, setCollapseDepth] = useState(2);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopy = () => {
    if (!parsedJson) return;
    navigator.clipboard.writeText(JSON.stringify(parsedJson, null, 2)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  if (!mounted) {
    return (
      <SharedCard
        sx={{
          height: "480px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress size={32} />
      </SharedCard>
    );
  }

  if (!parsedJson) {
    return (
      <SharedCard sx={{ p: 4, textAlign: "center" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            py: 4,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: "14px",
              bgcolor: (theme) => alpha(theme.palette.warning.main, 0.12),
              color: "warning.main",
              border: "1px solid",
              borderColor: (theme) => alpha(theme.palette.warning.main, 0.3),
            }}
          >
            <AccountTree sx={{ fontSize: 30 }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            No Parsed JSON Available
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ maxWidth: 440, mx: "auto", lineHeight: 1.6 }}
          >
            The JSON is either empty or has not been formatted yet. Please navigate to the <b>Raw JSON</b> tab and click <b>Format & Validate</b> first.
          </Typography>
        </Box>
      </SharedCard>
    );
  }

  return (
    <SharedCard sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header bar */}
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
            <AccountTree color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1rem" }}>
              Interactive JSON Tree
            </Typography>
          </Box>
          <SharedChip
            label={Array.isArray(parsedJson) ? `${parsedJson.length} Items (Array)` : `${Object.keys(parsedJson).length} Keys (Object)`}
            size="small"
            color="primary"
          />
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <SharedButton
            variant="outlined"
            color="inherit"
            size="small"
            onClick={handleCopy}
            startIcon={copied ? <Check /> : <ContentCopy />}
          >
            {copied ? "Copied!" : "Copy JSON"}
          </SharedButton>
        </Box>
      </Box>

      {/* Tree Content */}
      <Box
        sx={{
          p: 3,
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
          backdropFilter: "blur(12px)",
          overflowX: "auto",
          maxHeight: "560px",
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
        <ReactJson
          src={parsedJson}
          name={false}
          theme={isDark ? "twilight" : "rhea"}
          enableClipboard={true}
          displayDataTypes={true}
          displayObjectSize={true}
          collapsed={collapseDepth}
          style={{
            backgroundColor: "transparent",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.85rem",
          }}
        />
      </Box>
    </SharedCard>
  );
}
