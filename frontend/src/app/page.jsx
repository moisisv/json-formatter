"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Box, Snackbar, Alert, Fade } from "@mui/material";

import { useColorMode } from "../components/ThemeRegistry";
import AppHeader from "../components/AppHeader";
import AppSidebar, {
  SIDEBAR_WIDTH_EXPANDED,
  SIDEBAR_WIDTH_COLLAPSED,
} from "../components/AppSidebar";
import CommandPalette from "../components/CommandPalette";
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
import { UI_RADIUS } from "../constants/designTokens";

const LOCAL_STORAGE_KEY = "json_history";

function TabPanel({ children, value, index }) {
  if (value !== index) return null;

  return (
    <Box
      role="tabpanel"
      id={`toolkit-tabpanel-${index}`}
      aria-labelledby={`toolkit-tab-${index}`}
      className="animate-slide-up-in"
      sx={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}
    >
      {children}
    </Box>
  );
}

export default function Home() {
  const colorMode = useColorMode();
  const [tab, setTab] = useState(0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const [jsonText, setJsonText] = useState("");
  const [parsedJson, setParsedJson] = useState(null);
  const [history, setHistory] = useState([]);
  const [loadingFormat, setLoadingFormat] = useState(false);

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

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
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
    } catch {
      setError("Unable to connect to formatting server. Make sure the backend is running.");
      setShowErrorAlert(true);
      setParsedJson(null);
    } finally {
      setLoadingFormat(false);
    }
  };

  const handleRestore = useCallback((json) => {
    setJsonText(json);
    try {
      setParsedJson(JSON.parse(json));
    } catch {
      setParsedJson(null);
    }
    setTab(0);
    setHistoryDrawerOpen(false);
  }, []);

  const handleClearHistory = useCallback(() => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setHistory([]);
  }, []);

  const sidebarWidth = sidebarCollapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      {/* Fixed 64px Top Header */}
      <AppHeader
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenHistory={() => setHistoryDrawerOpen(true)}
        historyCount={history.length}
        onToggleTheme={colorMode.toggleColorMode}
      />

      {/* Shell Body with 64px top clearance */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          pt: "64px",
          minHeight: 0,
        }}
      >
        {/* Persistent Left Navigation Rail */}
        <AppSidebar
          activeTab={tab}
          onSelectTab={setTab}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onOpenHistory={() => setHistoryDrawerOpen(true)}
          historyCount={history.length}
        />

        {/* Main Content Viewport (Scroll Prevention: flex-1 min-h-0, no min-h-screen) */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            width: { xs: "100%", md: `calc(100% - ${sidebarWidth}px)` },
            ml: { xs: 0, md: `${sidebarWidth}px` },
            transition:
              "margin-left 300ms cubic-bezier(0.4, 0, 0.2, 1), width 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <Box
            component="main"
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              minHeight: 0,
              px: { xs: 1.5, sm: 2.5, md: 3 },
              pt: 2.5,
              pb: 4,
              maxWidth: "100%",
              overflowX: "hidden",
            }}
          >
            <TabPanel value={tab} index={0}>
              <JSONRawView
                jsonText={jsonText}
                onChange={setJsonText}
                onFormat={handleFormat}
                loadingFormat={loadingFormat}
                onOpenHistory={() => setHistoryDrawerOpen(true)}
                historyCount={history.length}
              />
            </TabPanel>

            <TabPanel value={tab} index={1}>
              <JSONTreeView
                parsedJson={parsedJson}
                onNavigateToRaw={() => setTab(0)}
              />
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
        </Box>
      </Box>

      {/* Slide-Over Format History Drawer */}
      <HistoryDrawer
        open={historyDrawerOpen}
        onClose={() => setHistoryDrawerOpen(false)}
        history={history}
        onRestore={handleRestore}
        onClearHistory={handleClearHistory}
      />

      {/* Global Command Palette (Ctrl+K) */}
      <CommandPalette
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectTab={setTab}
        onToggleTheme={colorMode.toggleColorMode}
        onOpenHistory={() => setHistoryDrawerOpen(true)}
        history={history}
        onRestoreHistory={handleRestore}
      />

      {/* Global Error Snackbar */}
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
            borderRadius: UI_RADIUS.surface,
            fontWeight: 500,
          }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
