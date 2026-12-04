"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  IconButton,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  Translate,
  Check,
  ContentCopy,
  AutoAwesome,
  Clear,
  Psychology,
  Token,
  Memory,
} from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import SharedPageHeader from "./SharedPageHeader";
import SharedStatTile from "./SharedStatTile";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

const SAMPLE_GREEKLISH =
  "Kalimera se olous! Pos pate simera? Elpizo ola na einai teleia kai i efarmogi na sas voithaei.";

export default function GreeklishConverter() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [stats, setStats] = useState(null);

  const handleTranslate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");
    setStats(null);

    try {
      const res = await fetch("http://localhost:3001/api/greeklish-to-greek", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ input }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Translation failed");
      }

      setOutput(data.output);
      setStats({
        provider: data.provider,
        model: data.model,
        usage: data.usage,
      });
    } catch (err) {
      setError(err.message || "Failed to contact the backend service.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const totalTokens = stats?.usage
    ? stats.usage.total_tokens ??
      (stats.usage.prompt_tokens || 0) + (stats.usage.completion_tokens || 0)
    : null;

  return (
    <Box>
      <SharedPageHeader
        title="Greeklish to Greek AI Translator"
        description="Convert phonetically written Greeklish into grammatically accurate Greek script with proper accents and orthography."
        icon={<Translate />}
        actions={<SharedChip label="AI Neural Engine" color="secondary" size="small" dot pulse />}
      />

      <SharedCard sx={{ p: { xs: 2.5, sm: 3 } }}>
        {/* Input Box */}
        <Box sx={{ position: "relative", mb: 2 }}>
          <SharedTextField
            label="Greeklish Input Text"
            multiline
            minRows={5}
            maxRows={10}
            placeholder="Type whatever you want in Greeklish (e.g., 'kalimera, ti kaneis? pos eisai?')..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            margin="none"
          />
          <Box
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              display: "flex",
              alignItems: "center",
              gap: 0.75,
            }}
          >
            {input ? (
              <>
                <SharedChip label={`${input.length} chars`} size="small" color="primary" />
                <IconButton
                  size="small"
                  onClick={() => setInput("")}
                  disabled={loading}
                  aria-label="Clear input"
                >
                  <Clear sx={{ fontSize: 16 }} />
                </IconButton>
              </>
            ) : (
              <SharedButton
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<AutoAwesome sx={{ fontSize: 15 }} />}
                onClick={() => setInput(SAMPLE_GREEKLISH)}
              >
                Sample
              </SharedButton>
            )}
          </Box>
        </Box>

        {/* Action Button */}
        <Box display="flex" justifyContent="flex-end" alignItems="center">
          <SharedButton
            variant="contained"
            color="primary"
            onClick={handleTranslate}
            disabled={!input.trim()}
            loading={loading}
            startIcon={<Translate sx={{ fontSize: 17 }} />}
          >
            Translate to Greek Script
          </SharedButton>
        </Box>

        {/* Error Panel */}
        {error && (
          <Box
            sx={{
              mt: 2.5,
              p: 2,
              bgcolor: alpha(theme.palette.error.main, 0.1),
              borderRadius: UI_RADIUS.surface,
              border: "1px solid",
              borderColor: alpha(theme.palette.error.main, 0.35),
            }}
          >
            <Typography variant="body2" color="error" fontWeight={500}>
              {error}
            </Typography>
          </Box>
        )}

        {/* AI Telemetry Stat Tiles (§7.2 AppStatTile) */}
        {output && stats && (
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} sm={4}>
              <SharedStatTile
                label="AI Provider"
                icon={<Psychology />}
                mono={false}
                value={
                  <span style={{ textTransform: "capitalize" }}>
                    {stats.provider ? stats.provider.replace("-", " ") : "OpenRouter"}
                  </span>
                }
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <SharedStatTile
                label="Model"
                icon={<Memory />}
                value={stats.model || "gemma-4-26b-a4b-it"}
                valueColor={isDark ? UI_COLORS.interactive : "primary.main"}
                sx={{ "& div": { fontSize: "0.95rem" } }}
              />
            </Grid>
            {totalTokens !== null && (
              <Grid item xs={12} sm={4}>
                <SharedStatTile
                  label="Tokens Computed"
                  icon={<Token />}
                  value={totalTokens}
                  valueColor="warning.main"
                />
              </Grid>
            )}
          </Grid>
        )}

        {/* Output View */}
        {output && (
          <Box
            sx={{
              mt: 2.5,
              p: 2.5,
              borderRadius: UI_RADIUS.surface,
              border: "1px solid",
              borderColor: isDark ? UI_COLORS.border : LIGHT_COLORS.border,
              bgcolor: isDark ? UI_COLORS.raised : "#F8FAFC",
            }}
          >
            <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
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
                Greek Translation Output
              </Typography>
              <SharedChip label={`${output.length} chars`} size="small" color="success" />
            </Box>

            <SharedTextField
              value={output}
              multiline
              minRows={5}
              maxRows={12}
              InputProps={{ readOnly: true }}
              margin="none"
              sx={{
                "& .MuiInputBase-input": {
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  fontWeight: 500,
                  fontFamily: FONT_FAMILIES.sans,
                },
              }}
            />

            <Box display="flex" justifyContent="flex-end" mt={2}>
              <SharedButton
                variant="outlined"
                color="inherit"
                size="small"
                onClick={handleCopy}
                startIcon={copied ? <Check sx={{ fontSize: 16 }} /> : <ContentCopy sx={{ fontSize: 16 }} />}
              >
                {copied ? "Copied!" : "Copy Result"}
              </SharedButton>
            </Box>
          </Box>
        )}
      </SharedCard>
    </Box>
  );
}
