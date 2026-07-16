"use client";

import React, { useState } from "react";
import { Box, Typography, Stack, Divider } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Translate, Check, ContentCopy } from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";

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

  return (
    <SharedCard sx={{ p: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Greeklish to Greek Translator
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Convert text written in Greeklish (Latin/English characters) into correct Greek script with proper accents and spelling using an AI agent.
      </Typography>

      <SharedTextField
        label="Input Greeklish Text"
        multiline
        minRows={5}
        maxRows={10}
        placeholder="Type whatever you want in Greeklish (e.g., 'kalimera, ti kaneis? pos eisai?')..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={loading}
      />

      <Box display="flex" justifyContent="flex-end" gap={2} mt={2} mb={4}>
        <SharedButton
          variant="contained"
          color="primary"
          onClick={handleTranslate}
          disabled={!input.trim()}
          loading={loading}
          startIcon={<Translate />}
        >
          Translate to Greek
        </SharedButton>
      </Box>

      {error && (
        <Box sx={{ mt: 2, mb: 2, p: 2, bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(211, 47, 47, 0.15)' : '#ffebee'), borderRadius: '6px', border: '1px solid', borderColor: 'error.main' }}>
          <Typography variant="body2" color="error">
            {error}
          </Typography>
        </Box>
      )}

      {output && stats && (
        <Box
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 1.5,
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
            border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
          }}
        >
          <Stack
            direction="row"
            spacing={3}
            divider={<Divider orientation="vertical" flexItem />}
            alignItems="center"
          >
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontWeight: 500 }}>
                Provider
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, textTransform: "capitalize" }}>
                {stats.provider ? stats.provider.replace("-", " ") : "N/A"}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontWeight: 500 }}>
                Model
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, fontFamily: "monospace" }}>
                {stats.model || "N/A"}
              </Typography>
            </Box>
            {stats.usage && (
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontWeight: 500 }}>
                  Tokens Used
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {stats.usage.total_tokens ?? (stats.usage.prompt_tokens + stats.usage.completion_tokens) ?? 0}
                </Typography>
              </Box>
            )}
          </Stack>
        </Box>
      )}

      {output && (
        <Box sx={{ mt: 2 }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "text.secondary",
              mb: 1,
              display: "block",
            }}
          >
            Greek Output
          </Typography>
          <SharedTextField
            value={output}
            multiline
            minRows={5}
            maxRows={10}
            InputProps={{ readOnly: true }}
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: "monospace",
                fontSize: "0.85rem",
              },
            }}
          />
          <Box display="flex" justifyContent="flex-end" mt={1.5}>
            <SharedButton
              variant="outlined"
              color="inherit"
              onClick={handleCopy}
              startIcon={copied ? <Check /> : <ContentCopy />}
            >
              {copied ? "Copied!" : "Copy Result"}
            </SharedButton>
          </Box>
        </Box>
      )}
    </SharedCard>
  );
}
