"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import {
  Translate,
  Check,
  ContentCopy,
  AutoAwesome,
  Clear,
  Psychology,
  Token,
} from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";

const SAMPLE_GREEKLISH = "Kalimera se olous! Pos pate simera? Elpizo ola na einai teleia kai i efarmogi na sas voithaei.";

export default function GreeklishConverter() {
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

  const handleLoadSample = () => {
    setInput(SAMPLE_GREEKLISH);
  };

  return (
    <SharedCard sx={{ p: { xs: 2.5, sm: 4 } }}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={1} flexWrap="wrap" gap={1}>
        <Box display="flex" alignItems="center" gap={1.25}>
          <Translate color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Greeklish to Greek AI Translator
          </Typography>
        </Box>
        <SharedChip
          label="AI Neural Engine"
          color="secondary"
          size="small"
          dot
          sx={{ height: 22, fontSize: "0.7rem" }}
        />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Convert phonetically written Greeklish (Latin/English characters) into grammatically accurate Greek script with proper accents (τόνους) and orthography.
      </Typography>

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
            top: 24,
            right: 12,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {input ? (
            <>
              <SharedChip label={`${input.length} chars`} size="small" color="primary" />
              <IconButton size="small" onClick={() => setInput("")} disabled={loading}>
                <Clear fontSize="small" />
              </IconButton>
            </>
          ) : (
            <SharedButton
              variant="outlined"
              size="small"
              startIcon={<AutoAwesome />}
              onClick={handleLoadSample}
              sx={{ py: 0.25, fontSize: "0.75rem" }}
            >
              Sample
            </SharedButton>
          )}
        </Box>
      </Box>

      {/* Action Button */}
      <Box display="flex" justifyContent="flex-end" alignItems="center" mb={3}>
        <SharedButton
          variant="contained"
          color="primary"
          onClick={handleTranslate}
          disabled={!input.trim()}
          loading={loading}
          startIcon={<Translate />}
          sx={{ px: 3.5 }}
        >
          Translate to Greek Script
        </SharedButton>
      </Box>

      {/* Error Panel */}
      {error && (
        <Box
          sx={{
            mb: 3,
            p: 2,
            bgcolor: (theme) => alpha(theme.palette.error.main, 0.1),
            borderRadius: "10px",
            border: "1px solid",
            borderColor: "error.main",
          }}
        >
          <Typography variant="body2" color="error" fontWeight={600}>
            {error}
          </Typography>
        </Box>
      )}

      {/* AI Stats Banner */}
      {output && stats && (
        <Box
          sx={{
            p: 2.5,
            mb: 3,
            borderRadius: "12px",
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(15, 23, 42, 0.55)"
                : "rgba(241, 245, 249, 0.8)",
            backdropFilter: "blur(16px)",
            border: "1px solid",
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? alpha(theme.palette.primary.main, 0.25)
                : alpha(theme.palette.primary.main, 0.2),
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 2, sm: 4 }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            divider={<Divider orientation="vertical" flexItem sx={{ display: { xs: "none", sm: "block" } }} />}
            flexWrap="wrap"
            useFlexGap
          >
            {/* Provider */}
            <Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", fontWeight: 700, letterSpacing: "0.05em", fontSize: "0.68rem" }}
              >
                AI PROVIDER
              </Typography>
              <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                <Psychology color="primary" fontSize="small" />
                <Typography variant="h6" sx={{ fontWeight: 700, textTransform: "capitalize", fontSize: "1rem" }}>
                  {stats.provider ? stats.provider.replace("-", " ") : "OpenRouter"}
                </Typography>
              </Box>
            </Box>

            {/* Model */}
            <Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", fontWeight: 700, letterSpacing: "0.05em", fontSize: "0.68rem" }}
              >
                MODEL
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "primary.main",
                  mt: 0.5,
                }}
              >
                {stats.model || "gemma-4-26b-a4b-it"}
              </Typography>
            </Box>

            {/* Token Usage */}
            {stats.usage && (
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", fontWeight: 700, letterSpacing: "0.05em", fontSize: "0.68rem" }}
                >
                  TOKENS COMPUTED
                </Typography>
                <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                  <Token color="secondary" fontSize="small" />
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1rem" }}>
                    {stats.usage.total_tokens ?? (stats.usage.prompt_tokens + stats.usage.completion_tokens) ?? 0}
                  </Typography>
                </Box>
              </Box>
            )}
          </Stack>
        </Box>
      )}

      {/* Output View */}
      {output && (
        <Box
          sx={{
            p: 2.5,
            borderRadius: "10px",
            border: "1px solid",
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.08)"
                : "rgba(15, 23, 42, 0.08)",
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(11, 15, 25, 0.6)"
                : "rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "text.secondary",
                fontSize: "0.72rem",
              }}
            >
              Greek Translation Output
            </Typography>
            <SharedChip label={`${output.length} characters`} size="small" color="success" />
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
              },
            }}
          />

          <Box display="flex" justifyContent="flex-end" mt={2}>
            <SharedButton
              variant="outlined"
              color="inherit"
              onClick={handleCopy}
              startIcon={copied ? <Check /> : <ContentCopy />}
            >
              {copied ? "Copied to Clipboard!" : "Copy Result"}
            </SharedButton>
          </Box>
        </Box>
      )}
    </SharedCard>
  );
}
