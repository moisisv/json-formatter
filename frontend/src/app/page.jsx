"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  Fade,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  Brightness4,
  Brightness7,
  Code,
  AccountTree,
  Transform,
  Fingerprint,
  Article,
  AccessTime,
  CompareArrows,
  Shield,
  Translate,
  AutoAwesome,
} from "@mui/icons-material";

import { useColorMode } from "../components/ThemeRegistry";
import HistoryDrawer from "../components/HistoryDrawer";
import JSONRawView from "../components/JSONRawView";
import JSONTreeView from "../components/JSONTreeView";
import Base64Converter from "../components/Base64Converter";
import MD5Hasher from "../components/MD5Hasher";
import MarkdownPreviewer from "../components/MarkdownPreviewer";
import TimestampConverter from "../components/TimestampConverter";
import TextDiff from "../components/TextDiff";
import CryptoTool from "../components/CryptoTool";
import GreeklishConverter from "../components/GreeklishConverter";
import SharedChip from "../components/SharedChip";

const LOCAL_STORAGE_KEY = "json_history";

// Entry transition component
function TabPanel({ children, value, index, ...other }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (value === index) {
      setMounted(true);
    } else {
      setMounted(false);
    }
  }, [value, index]);

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`toolkit-tabpanel-${index}`}
      aria-labelledby={`toolkit-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box
          sx={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.28s cubic-bezier(0.4, 0, 0.2, 1), transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)",
            pt: 1,
          }}
        >
          {children}
        </Box>
      )}
    </div>
  );
}

export default function Home() {
  const theme = useTheme();
  const colorMode = useColorMode();
  const [tab, setTab] = useState(0);
  const [jsonText, setJsonText] = useState("");
  const [parsedJson, setParsedJson] = useState(null);
  const [history, setHistory] = useState([]);
  const [loadingFormat, setLoadingFormat] = useState(false);

  // Alert & error notifications
  const [error, setError] = useState("");
  const [showErrorAlert, setShowErrorAlert] = useState(false);

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history from localStorage", e);
      }
    }
  }, []);

  const saveToHistory = useCallback((formattedJson) => {
    setHistory((prev) => {
      const newEntry = {
        id: Date.now(),
        json: formattedJson,
      };
      const newHistory = [newEntry, ...prev.slice(0, 49)];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  }, []);

  const handleFormat = async () => {
    if (!jsonText.trim()) return;
    setLoadingFormat(true);
    setError("");
    setShowErrorAlert(false);

    try {
      const res = await fetch("http://localhost:3001/api/format", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: jsonText }),
      });

      const data = await res.json();

      if (data.success) {
        setJsonText(data.output);
        saveToHistory(data.output);
        try {
          setParsedJson(JSON.parse(data.output));
        } catch {
          setParsedJson(null);
        }
      } else {
        setError(`Invalid JSON: ${data.error}`);
        setShowErrorAlert(true);
        setParsedJson(null);
      }
    } catch (err) {
      setError("Unable to connect to formatting server. Make sure the backend is running.");
      setShowErrorAlert(true);
      setParsedJson(null);
    } finally {
      setLoadingFormat(false);
    }
  };

  const handleRestore = (json) => {
    setJsonText(json);
    try {
      setParsedJson(JSON.parse(json));
    } catch {
      setParsedJson(null);
    }
    setTab(0); // Switch to raw view
  };

  const handleClearHistory = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setHistory([]);
  };

  const handleTabChange = (_, newValue) => {
    setTab(newValue);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", position: "relative" }}>
      {/* Sidebar Drawer */}
      <HistoryDrawer
        history={history}
        onRestore={handleRestore}
        onClearHistory={handleClearHistory}
      />

      {/* Main Container */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2.5, sm: 3.5, md: 5 },
          maxWidth: "100%",
          overflowX: "hidden",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Floating Glass Header Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 4,
            p: { xs: 2, sm: 2.5 },
            borderRadius: "14px",
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(15, 23, 42, 0.65)"
                : "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            border: "1px solid",
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.08)"
                : "rgba(15, 23, 42, 0.06)",
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)"
                : "0 8px 32px 0 rgba(31, 38, 135, 0.06), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)",
          }}
        >
          {/* Logo & Brand Identity */}
          <Box display="flex" alignItems="center" gap={2}>
            <Box
              sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 44,
                height: 44,
                borderRadius: "10px",
                background: (theme) =>
                  theme.palette.mode === "dark"
                    ? "linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)"
                    : "linear-gradient(135deg, #0284c7 0%, #4f46e5 100%)",
                boxShadow: (theme) =>
                  theme.palette.mode === "dark"
                    ? "0 4px 16px 0 rgba(56, 189, 248, 0.4)"
                    : "0 4px 16px 0 rgba(2, 132, 199, 0.35)",
              }}
            >
              <AutoAwesome sx={{ color: "#ffffff", fontSize: 24 }} />
            </Box>

            <Box>
              <Box display="flex" alignItems="center" gap={1.25}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    fontSize: { xs: "1.25rem", sm: "1.5rem" },
                    background: (theme) =>
                      theme.palette.mode === "dark"
                        ? "linear-gradient(135deg, #f8fafc 0%, #94a3b8 100%)"
                        : "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  DevSuite
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    fontSize: { xs: "1.25rem", sm: "1.5rem" },
                    background: (theme) =>
                      theme.palette.mode === "dark"
                        ? "linear-gradient(135deg, #38bdf8 0%, #a78bfa 100%)"
                        : "linear-gradient(135deg, #0284c7 0%, #7c3aed 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Toolkit
                </Typography>
                <SharedChip
                  label="PRO"
                  size="small"
                  color="secondary"
                  sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }}
                />
              </Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: { xs: "none", sm: "block" }, fontWeight: 500 }}
              >
                Next-Gen Developer Utilities & AI Tools
              </Typography>
            </Box>
          </Box>

          {/* Right Header Controls */}
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <SharedChip
                label="System Active"
                color="success"
                dot
                size="small"
                sx={{ height: 26 }}
              />
            </Box>

            <Tooltip
              title={
                theme.palette.mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
              }
            >
              <IconButton
                onClick={colorMode.toggleColorMode}
                sx={{
                  borderRadius: "10px",
                  p: 1.2,
                  border: "1px solid",
                  borderColor: (theme) =>
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(15, 23, 42, 0.08)",
                  bgcolor: (theme) =>
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.04)"
                      : "rgba(15, 23, 42, 0.03)",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.action.hover,
                    transform: "rotate(15deg) scale(1.05)",
                  },
                }}
              >
                {theme.palette.mode === "dark" ? (
                  <Brightness7 sx={{ color: "#fbbf24", fontSize: 20 }} />
                ) : (
                  <Brightness4 sx={{ color: "#6366f1", fontSize: 20 }} />
                )}
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Navigation Tabs (Glassy Segmented Control) */}
        <Box
          sx={{
            mb: 3.5,
            p: 0.75,
            borderRadius: "12px",
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(15, 23, 42, 0.5)"
                : "rgba(241, 245, 249, 0.7)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid",
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.06)"
                : "rgba(15, 23, 42, 0.06)",
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? "inset 0 1px 2px 0 rgba(0, 0, 0, 0.3)"
                : "inset 0 1px 2px 0 rgba(0, 0, 0, 0.04)",
          }}
        >
          <Tabs
            value={tab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              minHeight: 44,
              "& .MuiTabs-indicator": {
                display: "none",
              },
              "& .MuiTab-root": {
                textTransform: "none",
                borderRadius: "8px",
                minHeight: "38px",
                py: 0.85,
                px: 2.2,
                mr: 0.5,
                fontWeight: 600,
                fontSize: "0.85rem",
                letterSpacing: "0.01em",
                color: "text.secondary",
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                display: "flex",
                flexDirection: "row",
                gap: 1,
                alignItems: "center",
                "& .MuiSvgIcon-root": {
                  fontSize: 18,
                  mb: "0 !important",
                  transition: "transform 0.2s ease",
                },
                "&.Mui-selected": {
                  bgcolor: (theme) =>
                    theme.palette.mode === "dark"
                      ? "rgba(56, 189, 248, 0.18)"
                      : "rgba(2, 132, 199, 0.12)",
                  color: "primary.main",
                  border: "1px solid",
                  borderColor: (theme) =>
                    theme.palette.mode === "dark"
                      ? alpha(theme.palette.primary.main, 0.4)
                      : alpha(theme.palette.primary.main, 0.3),
                  boxShadow: (theme) =>
                    theme.palette.mode === "dark"
                      ? `0 2px 10px 0 ${alpha(theme.palette.primary.main, 0.25)}, inset 0 1px 0 0 rgba(255, 255, 255, 0.15)`
                      : `0 2px 8px 0 ${alpha(theme.palette.primary.main, 0.18)}, inset 0 1px 0 0 rgba(255, 255, 255, 0.8)`,
                  "& .MuiSvgIcon-root": {
                    transform: "scale(1.1)",
                    color: "primary.main",
                  },
                },
                "&:hover": {
                  bgcolor: (theme) =>
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.05)"
                      : "rgba(15, 23, 42, 0.04)",
                  color: "text.primary",
                },
              },
            }}
          >
            <Tab icon={<Code />} label="Raw JSON" />
            <Tab icon={<AccountTree />} label="JSON Tree" />
            <Tab icon={<Transform />} label="Base64" />
            <Tab icon={<Fingerprint />} label="MD5 Hash" />
            <Tab icon={<Article />} label="Markdown" />
            <Tab icon={<AccessTime />} label="Timestamp" />
            <Tab icon={<CompareArrows />} label="Text Diff" />
            <Tab icon={<Shield />} label="AES Crypto" />
            <Tab icon={<Translate />} label="Greeklish AI" />
          </Tabs>
        </Box>

        {/* Tab Panels */}
        <TabPanel value={tab} index={0}>
          <JSONRawView
            jsonText={jsonText}
            onChange={setJsonText}
            onFormat={handleFormat}
            loadingFormat={loadingFormat}
          />
        </TabPanel>

        <TabPanel value={tab} index={1}>
          <JSONTreeView parsedJson={parsedJson} />
        </TabPanel>

        <TabPanel value={tab} index={2}>
          <Base64Converter />
        </TabPanel>

        <TabPanel value={tab} index={3}>
          <MD5Hasher />
        </TabPanel>

        <TabPanel value={tab} index={4}>
          <MarkdownPreviewer />
        </TabPanel>

        <TabPanel value={tab} index={5}>
          <TimestampConverter />
        </TabPanel>

        <TabPanel value={tab} index={6}>
          <TextDiff />
        </TabPanel>

        <TabPanel value={tab} index={7}>
          <CryptoTool />
        </TabPanel>

        <TabPanel value={tab} index={8}>
          <GreeklishConverter />
        </TabPanel>
      </Box>

      {/* Global Alerts & Error Notifications */}
      <Snackbar
        open={showErrorAlert}
        autoHideDuration={6000}
        onClose={() => setShowErrorAlert(false)}
        TransitionComponent={Fade}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setShowErrorAlert(false)}
          sx={{
            borderRadius: "10px",
            boxShadow: "0 8px 24px rgba(220, 38, 38, 0.35)",
            backdropFilter: "blur(12px)",
            fontWeight: 600,
          }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
