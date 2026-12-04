"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  Visibility,
  VisibilityOff,
  Lock,
  LockOpen,
  Check,
  ContentCopy,
  Shield,
  Clear,
  Key,
} from "@mui/icons-material";
import CryptoJS from "crypto-js";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";
import SharedChip from "./SharedChip";
import SharedPageHeader from "./SharedPageHeader";
import {
  UI_COLORS,
  LIGHT_COLORS,
  UI_RADIUS,
  FONT_FAMILIES,
} from "../constants/designTokens";

const CRYPTO_KEY_STORAGE_KEY = "crypto_secret_key";

const extractCipherText = (rawInput) => {
  if (!rawInput || typeof rawInput !== "string") return "";
  let cipherText = rawInput.trim();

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
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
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

  const isError = output.startsWith("Error:");

  return (
    <Box>
      <SharedPageHeader
        title="AES-256 Cryptography Suite"
        description="Encrypt plain text and JSON into AES cipher blocks or decrypt cipher envelopes using a passphrase."
        icon={<Shield />}
        actions={<SharedChip label="AES-CBC / PKCS7" size="small" color="secondary" pill />}
      />

      <SharedCard sx={{ p: { xs: 2.5, sm: 3 } }}>
        {/* Secret Passphrase Bar */}
        <Box sx={{ mb: 2.5 }}>
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={0.75}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "text.secondary",
              }}
            >
              Secret Encryption Key / Passphrase
            </Typography>
            <SharedButton
              variant="outlined"
              color="inherit"
              size="small"
              startIcon={<Key sx={{ fontSize: 15 }} />}
              onClick={handleGenerateKey}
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
                  <Lock sx={{ fontSize: 17, color: "primary.main" }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    size="small"
                    aria-label={showPassword ? "Hide key" : "Show key"}
                  >
                    {showPassword ? <VisibilityOff sx={{ fontSize: 17 }} /> : <Visibility sx={{ fontSize: 17 }} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiInputBase-input": {
                fontFamily: FONT_FAMILIES.mono,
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
                fontFamily: FONT_FAMILIES.mono,
                fontSize: "0.84rem",
              },
            }}
          />
          {input && (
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
              <SharedChip label={`${input.length} chars`} size="small" color="primary" />
              <IconButton size="small" onClick={() => setInput("")} aria-label="Clear input">
                <Clear sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          )}
        </Box>

        {/* Action Buttons */}
        <Box display="flex" justifyContent="flex-end" alignItems="center" gap={1.25}>
          <SharedButton
            variant="outlined"
            color="secondary"
            onClick={handleDecrypt}
            disabled={!input || !secretKey}
            startIcon={<LockOpen sx={{ fontSize: 17 }} />}
          >
            Decrypt Cipher
          </SharedButton>

          <SharedButton
            variant="contained"
            color="primary"
            onClick={handleEncrypt}
            disabled={!input || !secretKey}
            startIcon={<Lock sx={{ fontSize: 17 }} />}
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
              borderRadius: UI_RADIUS.surface,
              border: "1px solid",
              borderColor: isError
                ? "error.main"
                : isDark
                ? UI_COLORS.border
                : LIGHT_COLORS.border,
              bgcolor: isError
                ? alpha(theme.palette.error.main, 0.08)
                : isDark
                ? UI_COLORS.raised
                : "#F8FAFC",
            }}
          >
            <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: isError ? "error.main" : "text.secondary",
                  fontSize: "0.72rem",
                }}
              >
                {isError ? "Crypto Error" : "Crypto Result"}
              </Typography>

              {!isError && (
                <Box display="flex" alignItems="center" gap={1}>
                  {isJsonOutput && <SharedChip label="Formatted JSON" size="small" color="primary" />}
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
                  fontFamily: FONT_FAMILIES.mono,
                  fontSize: "0.84rem",
                  color: isError ? "error.main" : "text.primary",
                },
              }}
            />

            {!isError && (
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
            )}
          </Box>
        )}
      </SharedCard>
    </Box>
  );
}
