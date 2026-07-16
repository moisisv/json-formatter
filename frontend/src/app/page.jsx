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
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { Brightness4, Brightness7, Construction } from "@mui/icons-material";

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

const LOCAL_STORAGE_KEY = "json_history";

// Entry transition component (Section 11)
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
            transform: mounted ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.25s ease-out, transform 0.25s ease-out",
            pt: 2,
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
  
  // Alert & copy feedback states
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
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar Drawer */}
      <HistoryDrawer
        history={history}
        onRestore={handleRestore}
        onClearHistory={handleClearHistory}
      />

      {/* Main Panel */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 3, md: 5 },
          maxWidth: "100%",
          overflowX: "hidden",
          bgcolor: (theme) => theme.palette.background.default,
        }}
      >
        {/* Header Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 4,
          }}
        >
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              component="img"
              src="/logo.png"
              alt="DevSuite Logo"
              sx={{
                width: 38,
                height: 38,
                borderRadius: "6px",
                boxShadow: (theme) => `0 2px 8px ${alpha(theme.palette.primary.main, 0.25)}`,
              }}
            />
            <Typography variant="h4" sx={{ fontWeight: 700, letterSpacing: "-0.02em" }}>
              DevSuite Toolkit
            </Typography>
          </Box>

          <Tooltip title={theme.palette.mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}>
            <IconButton onClick={colorMode.toggleColorMode} color="inherit">
              {theme.palette.mode === "dark" ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
          </Tooltip>
        </Box>

        {/* Navigation Tabs Custom Styled as Pills (Section 17) */}
        <Tabs
          value={tab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            mb: 4,
            "& .MuiTabs-indicator": {
              display: "none",
            },
            "& .MuiTab-root": {
              textTransform: "none",
              borderRadius: "4px",
              minHeight: "36px",
              py: 0.75,
              px: 2.5,
              mr: 1,
              fontWeight: 500,
              fontSize: "0.875rem",
              color: "text.secondary",
              transition: "background-color 0.15s, color 0.15s",
              "&.Mui-selected": {
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                color: "primary.main",
                fontWeight: 600,
                "&:hover": {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.18),
                },
              },
              "&:hover": {
                bgcolor: (theme) => theme.palette.action.hover,
                color: "text.primary",
              },
            },
          }}
        >
          <Tab label="Raw JSON" />
          <Tab label="JSON Tree" />
          <Tab label="Base64" />
          <Tab label="MD5 Hash" />
          <Tab label="Markdown" />
          <Tab label="Timestamp" />
          <Tab label="Text Diff" />
          <Tab label="Crypto" />
          <Tab label="Greeklish to Greek" />
        </Tabs>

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

      {/* Global Inline Alerts & Error Notifications */}
      <Snackbar
        open={showErrorAlert}
        autoHideDuration={6000}
        onClose={() => setShowErrorAlert(false)}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setShowErrorAlert(false)}
          sx={{ borderRadius: "6px" }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
