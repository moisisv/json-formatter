"use client";

import React, { useState, useEffect } from "react";
import { Box, Typography, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff, Lock, Check, ContentCopy } from "@mui/icons-material";
import CryptoJS from "crypto-js";
import SharedTextField from "./SharedTextField";
import SharedButton from "./SharedButton";
import SharedCard from "./SharedCard";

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
        for (const key of ["data", "Data", "ciphertext", "cipherText", "cipher", "encrypted", "payload", "value"]) {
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

  const handleEncrypt = () => {
    try {
      let dataToEncrypt = input;
      // Try parsing to see if it is JSON
      try {
        const parsed = JSON.parse(input);
        dataToEncrypt = JSON.stringify(parsed);
      } catch {
        // Keep as string
      }
      const encrypted = CryptoJS.AES.encrypt(dataToEncrypt, secretKey).toString();
      setOutput(encrypted);
    } catch {
      setOutput("Error: Encryption failed");
    }
  };

  const handleDecrypt = () => {
    try {
      if (!input || !input.trim()) return;
      const cipherToDecrypt = extractCipherText(input);

      const bytes = CryptoJS.AES.decrypt(cipherToDecrypt, secretKey);
      const decryptedString = bytes.toString(CryptoJS.enc.Utf8);

      if (!decryptedString) {
        setOutput("Error: Decryption failed. Please check your secret key or input data.");
        return;
      }

      // Try to pretty-format JSON output
      try {
        const parsed = JSON.parse(decryptedString);
        setOutput(JSON.stringify(parsed, null, 2));
      } catch {
        setOutput(decryptedString);
      }
    } catch {
      setOutput("Error: Decryption failed. Invalid format or corrupted data.");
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
        AES Crypto Tool
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Encrypt plain text/JSON using AES-256 or decrypt cipher blocks using a shared secret key.
      </Typography>

      <SharedTextField
        label="Secret Passphrase"
        type={showPassword ? "text" : "password"}
        value={secretKey}
        onChange={handleSecretKeyChange}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <SharedTextField
        label="Input Data (Plain Text or Base64 Cipher)"
        multiline
        minRows={5}
        maxRows={10}
        placeholder="Enter text to encrypt or AES cipher block to decrypt..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <Box display="flex" justifyContent="flex-end" gap={2} mt={2} mb={4}>
        <SharedButton
          variant="contained"
          color="primary"
          onClick={handleEncrypt}
          disabled={!input || !secretKey}
          startIcon={<Lock />}
        >
          Encrypt
        </SharedButton>
        <SharedButton
          variant="outlined"
          color="secondary"
          onClick={handleDecrypt}
          disabled={!input || !secretKey}
        >
          Decrypt
        </SharedButton>
      </Box>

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
            Crypto Result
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
              disabled={output.startsWith("Error:")}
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
