"use client";

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Check, ContentCopy, LockOpen } from "@mui/icons-material";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";

export default function MD5Hasher() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleHash = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/api/md5", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      if (data.output) {
        setOutput(data.output);
      } else {
        setOutput("Error: Unable to compute MD5");
      }
    } catch {
      setOutput("Error: Could not connect to hashing server");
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
        MD5 Hasher
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Calculate MD5 cryptographic hash values for any text input.
      </Typography>

      <SharedTextField
        label="Input Text"
        multiline
        minRows={5}
        maxRows={12}
        placeholder="Enter text to hash..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <Box display="flex" justifyContent="flex-end" mt={2} mb={3}>
        <SharedButton
          variant="contained"
          color="primary"
          onClick={handleHash}
          loading={loading}
          disabled={!input}
          startIcon={<LockOpen />}
        >
          Compute MD5
        </SharedButton>
      </Box>

      {output && (
        <Box sx={{ mt: 2 }}>
          <SharedTextField
            label="MD5 Output"
            value={output}
            InputProps={{ readOnly: true }}
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: "monospace",
                fontWeight: 600,
                color: output.startsWith("Error:") ? "error.main" : "primary.main",
              },
            }}
          />
          <Box display="flex" justifyContent="flex-end" mt={1.5}>
            <SharedButton
              variant="outlined"
              color="inherit"
              onClick={handleCopy}
              disabled={output.startsWith("Error:")}
              startIcon={copied ? <Check /> : <ContentCopy />}
            >
              {copied ? "Copied!" : "Copy Hash"}
            </SharedButton>
          </Box>
        </Box>
      )}
    </SharedCard>
  );
}
