"use client";

import React, { useState, useEffect } from "react";
import { Box, CircularProgress, useTheme, Typography } from "@mui/material";
import dynamic from "next/dynamic";
import { AccountTree, Check, ContentCopy, Code } from "@mui/icons-material";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import SharedButton from "./SharedButton";
import SharedTabSelection from "./SharedTabSelection";
import SharedPageHeader from "./SharedPageHeader";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

const ReactJson = dynamic(() => import("react-json-view"), {
  ssr: false,
  loading: () => <CircularProgress size={24} />,
});

export default function JSONTreeView({ parsedJson, onNavigateToRaw }) {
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

  return (
    <Box>
      <SharedPageHeader
        title="Interactive JSON Tree"
        description="Explore validated JSON objects and arrays with configurable depth folding and node inspection."
        icon={<AccountTree />}
        actions={
          parsedJson ? (
            <SharedChip
              label={
                Array.isArray(parsedJson)
                  ? `${parsedJson.length} Items (Array)`
                  : `${Object.keys(parsedJson).length} Keys (Object)`
              }
              size="small"
              color="primary"
            />
          ) : null
        }
      />

      {!mounted ? (
        <SharedCard
          sx={{
            height: 460,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress size={28} />
        </SharedCard>
      ) : !parsedJson ? (
        <SharedCard sx={{ p: 5, textAlign: "center" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              py: 3,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                borderRadius: "9999px",
                bgcolor: "rgba(245, 158, 11, 0.12)",
                color: "warning.main",
                border: "1px solid rgba(245, 158, 11, 0.28)",
              }}
            >
              <AccountTree sx={{ fontSize: 24 }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 600 }}>
              No Parsed JSON Available
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: 440, mx: "auto", lineHeight: 1.6 }}
            >
              Format and validate a JSON payload in the <strong>Raw JSON</strong> view first to inspect its tree hierarchy here.
            </Typography>
            {onNavigateToRaw && (
              <SharedButton
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<Code sx={{ fontSize: 16 }} />}
                onClick={onNavigateToRaw}
              >
                Open Raw JSON Editor
              </SharedButton>
            )}
          </Box>
        </SharedCard>
      ) : (
        <SharedCard sx={{ p: { xs: 2, sm: 2.5 } }}>
          {/* Tree Controls Toolbar */}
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
            <SharedTabSelection
              size="small"
              value={collapseDepth}
              onChange={setCollapseDepth}
              options={[
                { value: 1, label: "Depth 1" },
                { value: 2, label: "Depth 2" },
                { value: false, label: "Expand All" },
              ]}
            />

            <SharedButton
              variant="outlined"
              color="inherit"
              size="toolbar"
              onClick={handleCopy}
              startIcon={copied ? <Check sx={{ fontSize: 15 }} /> : <ContentCopy sx={{ fontSize: 15 }} />}
            >
              {copied ? "Copied!" : "Copy JSON"}
            </SharedButton>
          </Box>

          {/* Tree Content */}
          <Box
            className="custom-scrollbar"
            sx={{
              p: 2.5,
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
              borderRadius: UI_RADIUS.control,
              bgcolor: isDark ? UI_COLORS.input : "#F8FAFC",
              overflowX: "auto",
              maxHeight: 540,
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
                fontFamily: FONT_FAMILIES.mono,
                fontSize: "0.84rem",
              }}
            />
          </Box>
        </SharedCard>
      )}
    </Box>
  );
}
