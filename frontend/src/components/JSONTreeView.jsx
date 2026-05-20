"use client";

import React, { useState, useEffect } from "react";
import { Box, Alert, CircularProgress, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import dynamic from "next/dynamic";

const ReactJson = dynamic(() => import("react-json-view"), {
  ssr: false,
  loading: () => <CircularProgress size={24} />,
});

export default function JSONTreeView({ parsedJson }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{
          p: 4,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: "6px",
          bgcolor: (theme) => theme.palette.background.paper,
        }}
      >
        <CircularProgress size={32} />
      </Box>
    );
  }

  if (!parsedJson) {
    return (
      <Alert severity="warning" sx={{ borderRadius: "6px" }}>
        Cannot display Tree View. The JSON is empty or invalid. Format the JSON in Raw View first.
      </Alert>
    );
  }

  return (
    <Box
      sx={{
        p: 3,
        border: "1px solid",
        borderColor: (theme) => theme.palette.divider,
        borderRadius: "6px",
        bgcolor: (theme) =>
          isDark ? alpha(theme.palette.background.paper, 0.4) : theme.palette.background.paper,
        overflowX: "auto",
        maxHeight: "600px",
        "&::-webkit-scrollbar": {
          width: "6px",
          height: "6px",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: (theme) => alpha(theme.palette.text.disabled, 0.2),
          borderRadius: "3px",
        },
      }}
    >
      <ReactJson
        src={parsedJson}
        name={null}
        theme={isDark ? "twilight" : "rhea"}
        enableClipboard={true}
        displayDataTypes={false}
        displayObjectSize={true}
        collapsed={2}
        style={{
          backgroundColor: "transparent",
          fontFamily: "monospace",
          fontSize: "0.85rem",
        }}
      />
    </Box>
  );
}
