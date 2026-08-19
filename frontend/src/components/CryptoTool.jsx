"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  InputAdornment,
  IconButton,
  Tooltip,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import {
  Visibility,
  VisibilityOff,
  Lock,
  LockOpen,
  Check,
  ContentCopy,
  Shield,
  AutoAwesome,
  Clear,
  Key,
} from "@mui/icons-material";
import CryptoJS from "crypto-js";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";

const CRYPTO_KEY_STORAGE_KEY = "crypto_secret_key";

const extractCipherText = (rawInput) => {
  if (!rawInput || typeof rawInput !== "string") return "";
  let cipherText = rawInput.trim();

  // Try parsing JSON first
  try {
    const parsed = JSON.parse(cipherText);

    const findCipher = (obj) => {
      if (!obj) return null;
      if (typeof obj === "string") return obj.trim();
      if (typeof obj === "object" && !Array.isArray(obj)) {
        for (const key of [
          "data",
          "Data",
          "ciphertext",
          "cipherText",
          "cipher",
          "encrypted",
          "payload",
          "value",
        ]) {
          if (typeof obj[key] === "string" && obj[key].trim()) {
            return obj[key].trim();
          }
        }
        for (const k of Object.keys(obj)) {
          if (typeof obj[k] === "object" && obj[k] !== null) {
            const nested = findCipher(obj[k]);
            if (nested) return nested;
          }
        }
      }
      return null;
    };

    const extracted = findCipher(parsed);
    if (extracted) {
      return extracted;
    }
  } catch {
    // If standard JSON.parse fails, try regex for common formats like {data: "..."} or data=...
    const match = cipherText.match(
      /(?:["']?(?:data|Data|ciphertext|cipherText|cipher|encrypted|payload|value)["']?)\s*[:=]\s*["']?([A-Za-z0-9+/=_-]+)["']?/i
    );
    if (match && match[1]) {
      return match[1].trim();
    }
  }

  return cipherText;
};

export default function CryptoTool() {
  const [secretKey, setSecretKey] = useState("anosys-default-secret-key-123");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isJsonOutput, setIsJsonOutput] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedKey = localStorage.getItem(CRYPTO_KEY_STORAGE_KEY);
      if (savedKey) {
        setSecretKey(savedKey);
      }
    }
  }, []);

  const handleSecretKeyChange = (e) => {
    const val = e.target.value;
    setSecretKey(val);
    if (typeof window !== "undefined") {
      localStorage.setItem(CRYPTO_KEY_STORAGE_KEY, val);
    }
  };

  const handleGenerateKey = () => {
    const randomKey = CryptoJS.lib.WordArray.random(16).toString();
    setSecretKey(randomKey);
    if (typeof window !== "undefined") {
      localStorage.setItem(CRYPTO_KEY_STORAGE_KEY, randomKey);
    }
  };

  const handleEncrypt = () => {
    try {
      let dataToEncrypt = input;
      // Try parsing to see if it is valid JSON
      try {
        const parsed = JSON.parse(input);
        dataToEncrypt = JSON.stringify(parsed);
      } catch {
        // Keep as raw string
      }
      const encrypted = CryptoJS.AES.encrypt(dataToEncrypt, secretKey).toString();
      setOutput(encrypted);
      setIsJsonOutput(false);
    } catch {
      setOutput("Error: Encryption failed");
      setIsJsonOutput(false);
    }
  };

  const handleDecrypt = () => {
    try {
      if (!input || !input.trim()) return;
      const cipherToDecrypt = extractCipherText(input);

      const bytes = CryptoJS.AES.decrypt(cipherToDecrypt, secretKey);
      const decryptedString = bytes.toString(CryptoJS.enc.Utf8);

      if (!decryptedString) {
        setOutput("Error: Decryption failed. Please check your secret key or input cipher.");
        setIsJsonOutput(false);
        return;
      }

      // Try to pretty-format JSON output
      try {
        const parsed = JSON.parse(decryptedString);
        setOutput(JSON.stringify(parsed, null, 2));
        setIsJsonOutput(true);
      } catch {
        setOutput(decryptedString);
        setIsJsonOutput(false);
      }
    } catch {
      setOutput("Error: Decryption failed. Invalid format or corrupted ciphertext.");
      setIsJsonOutput(false);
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
    <SharedCard sx={{ p: { xs: 2.5, sm: 4 } }}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={1} flexWrap="wrap" gap={1}>
        <Box display="flex" alignItems="center" gap={1.25}>
          <Shield color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            AES-256 Cryptography Suite
          </Typography>
        </Box>
        <SharedChip
          label="AES-CBC / PKCS7"
          size="small"
          color="secondary"
          sx={{ height: 22, fontSize: "0.7rem" }}
        />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Encrypt plain text and JSON structures into secure AES cipher blocks or decrypt cipher envelopes using a passphrase.
      </Typography>

      {/* Secret Passphrase Bar */}
      <Box sx={{ mb: 2.5 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={0.5}>
          <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
            SECRET ENCRYPTION KEY / PASSPHRASE
          </Typography>
          <SharedButton
            variant="outlined"
            size="small"
            startIcon={<Key />}
            onClick={handleGenerateKey}
            sx={{ py: 0.25, fontSize: "0.75rem" }}
          >
            Generate Random Key
          </SharedButton>
        </Box>

        <SharedTextField
          type={showPassword ? "text" : "password"}
          value={secretKey}
          onChange={handleSecretKeyChange}
          placeholder="Enter secret passphrase..."
          margin="none"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Lock fontSize="small" sx={{ color: "primary.main" }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                  {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiInputBase-input": {
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.875rem",
            },
          }}
        />
      </Box>

      {/* Input Data */}
      <Box sx={{ position: "relative", mb: 2 }}>
        <SharedTextField
          label="Input Data (Plain Text, JSON, or Base64 Cipher Block)"
          multiline
          minRows={5}
          maxRows={10}
          placeholder="Enter plain text to encrypt or paste AES ciphertext envelope (e.g. U2FsdGVkX1... or { data: '...' }) to decrypt..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          margin="none"
          sx={{
            "& .MuiInputBase-input": {
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.85rem",
            },
          }}
        />
        {input && (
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
            <SharedChip label={`${input.length} chars`} size="small" color="primary" />
            <IconButton size="small" onClick={() => setInput("")}>
              <Clear fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Box>

      {/* Action Buttons */}
      <Box display="flex" justifyContent="flex-end" alignItems="center" gap={1.5} mb={3}>
        <SharedButton
          variant="outlined"
          color="secondary"
          onClick={handleDecrypt}
          disabled={!input || !secretKey}
          startIcon={<LockOpen />}
          sx={{ px: 3 }}
        >
          Decrypt Cipher
        </SharedButton>

        <SharedButton
          variant="contained"
          color="primary"
          onClick={handleEncrypt}
          disabled={!input || !secretKey}
          startIcon={<Lock />}
          sx={{ px: 3.5 }}
        >
          Encrypt Data
        </SharedButton>
      </Box>

      {/* Output View */}
      {output && (
        <Box
          sx={{
            mt: 3,
            p: 2.5,
            borderRadius: "10px",
            border: "1px solid",
            borderColor: (theme) =>
              output.startsWith("Error:")
                ? theme.palette.error.main
                : theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.08)"
                : "rgba(15, 23, 42, 0.08)",
            bgcolor: (theme) =>
              output.startsWith("Error:")
                ? alpha(theme.palette.error.main, 0.08)
                : theme.palette.mode === "dark"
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
                color: output.startsWith("Error:") ? "error.main" : "text.secondary",
                fontSize: "0.72rem",
              }}
            >
              {output.startsWith("Error:") ? "Crypto Error" : "Crypto Result"}
            </Typography>

            {!output.startsWith("Error:") && (
              <Box display="flex" alignItems="center" gap={1}>
                {isJsonOutput && (
                  <SharedChip label="Formatted JSON" size="small" color="primary" />
                )}
                <SharedChip label={`${output.length} chars`} size="small" color="success" />
              </Box>
            )}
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
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.85rem",
                color: output.startsWith("Error:") ? "error.main" : "text.primary",
              },
            }}
          />

          {!output.startsWith("Error:") && (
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
          )}
        </Box>
      )}
    </SharedCard>
  );
}
