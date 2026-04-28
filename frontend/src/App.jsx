import { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Alert,
  Typography,
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Snackbar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Tabs,
  Tab,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import ReactJson from "react-json-view";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import * as Diff from "diff";
import CryptoJS from "crypto-js";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

const LOCAL_STORAGE_KEY = "json_history";
const CRYPTO_KEY_STORAGE_KEY = "crypto_secret_key";


const copy2clipboard = async (text = "") => {
  // dispatch(saveZeroPixelConfig(params));
  if ("clipboard" in navigator) {
    return await navigator.clipboard.writeText(text);
  } else {
    return document.execCommand("copy", true, text);
  }
};

function App() {
  const [jsonText, setJsonText] = useState("");
  const [error, setError] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [history, setHistory] = useState([]);
  const [copySuccess, setCopySuccess] = useState(false);
  const [tab, setTab] = useState(0);
  const [parsedJson, setParsedJson] = useState(null);
  const [markdownText, setMarkdownText] = useState("");

  // Base64 states
  const [base64Input, setBase64Input] = useState("");
  const [base64Output, setBase64Output] = useState("");

  const [md5Input, setMd5Input] = useState("");
  const [md5Output, setMd5Output] = useState("");

  // Timestamp states
  const [timestampInput, setTimestampInput] = useState("");
  const [timestampLocalTime, setTimestampLocalTime] = useState("");
  const [timestampUtcTime, setTimestampUtcTime] = useState("");
  const [currentTimestamp, setCurrentTimestamp] = useState(Date.now());

  // Diff states
  const [diffText1, setDiffText1] = useState("");
  const [diffText2, setDiffText2] = useState("");
  const [diffResult, setDiffResult] = useState([]);

  // Crypto states
  const [cryptoSecretKey, setCryptoSecretKey] = useState(
    localStorage.getItem(CRYPTO_KEY_STORAGE_KEY) || "anosys-default-secret-key-123"
  );
  const [cryptoInput, setCryptoInput] = useState("");
  const [cryptoOutput, setCryptoOutput] = useState("");
  const [showPassword, setShowPassword] = useState(false);




  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CRYPTO_KEY_STORAGE_KEY, cryptoSecretKey);
  }, [cryptoSecretKey]);


  const saveToHistory = (formattedJson) => {
    const newEntry = {
      id: Date.now(),
      json: formattedJson,
    };
    const newHistory = [newEntry, ...history.slice(0, 49)];
    setHistory(newHistory);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newHistory));
  };

  const handleFormat = async () => {
    setError("");
    setShowAlert(false);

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
        setShowAlert(true);
        setParsedJson(null);
      }
    } catch (err) {
      setError("Unable to connect to server.");
      setShowAlert(true);
      setParsedJson(null);
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonText).then(
      () => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      },
      () => {
        setError("Failed to copy to clipboard");
        setShowAlert(true);
      }
    );
  };

  const handleCopyBase64 = () => {
    navigator.clipboard.writeText(base64Output).then(
      () => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      },
      () => {
        setError("Failed to copy to clipboard");
        setShowAlert(true);
      }
    );
  };

  const handleRestore = (json) => {
    setJsonText(json);
    try {
      setParsedJson(JSON.parse(json));
    } catch {
      setParsedJson(null);
    }
  };

  const handleClearHistory = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setHistory([]);
  };

  const handleTabChange = (_, newValue) => {
    setTab(newValue);

    // Reset Base64 fields when switching tabs 2 or 3
    if (newValue === 2 || newValue === 3) {
      setBase64Input("");
      setBase64Output("");
    }
  };

  // Base64 handlers
  const handleEncodeBase64 = () => {
    try {
      setBase64Output(btoa(base64Input));
    } catch {
      setBase64Output("Error: Unable to encode");
    }
  };

  const handleDecodeBase64 = () => {
    try {
      // Convert Base64 to byte array
      const bytes = Uint8Array.from(atob(base64Input), (c) => c.charCodeAt(0));
      // Decode UTF-8 bytes
      const decoded = new TextDecoder("utf-8").decode(bytes);
      setBase64Output(decoded);
    } catch {
      setBase64Output("Error: Invalid Base64 string");
    }
  };

  // Handler
  const handleMd5Convert = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/md5", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: md5Input }),
      });
      const data = await res.json();
      if (data.output) setMd5Output(data.output);
      else setMd5Output("Error computing MD5");
    } catch {
      setMd5Output("Error connecting to server");
    }
  };

  // Timestamp handlers
  const handleConvertTimestamp = () => {
    try {
      let timestamp = parseInt(timestampInput);
      if (isNaN(timestamp)) {
        setTimestampLocalTime("Invalid timestamp");
        setTimestampUtcTime("Invalid timestamp");
        return;
      }
      // If timestamp is less than 10 billion, it's likely in seconds, convert to milliseconds
      if (timestamp < 10000000000) {
        timestamp = timestamp * 1000;
      }
      const date = new Date(timestamp);
      setTimestampLocalTime(date.toLocaleString());
      setTimestampUtcTime(date.toUTCString());
    } catch {
      setTimestampLocalTime("Error converting timestamp");
      setTimestampUtcTime("Error converting timestamp");
    }
  };

  const handleGetCurrentTimestamp = () => {
    const now = Date.now();
    copy2clipboard(now)
    setCurrentTimestamp(now);
    setTimestampInput(now.toString());
    const date = new Date(now);
    setTimestampLocalTime(date.toLocaleString());
    setTimestampUtcTime(date.toUTCString());
  };

  const handleCompare = () => {
    const diff = Diff.diffLines(diffText1, diffText2);
    setDiffResult(diff);
  };

  // Crypto handlers
  const handleCryptoEncrypt = () => {
    try {
      // Try to parse as JSON first, if it fails, just encrypt as string
      let dataToEncrypt;
      try {
        dataToEncrypt = JSON.parse(cryptoInput);
      } catch {
        dataToEncrypt = cryptoInput;
      }

      const jsonString = typeof dataToEncrypt === "string" ? dataToEncrypt : JSON.stringify(dataToEncrypt);
      const encrypted = CryptoJS.AES.encrypt(jsonString, cryptoSecretKey).toString();
      setCryptoOutput(encrypted);
    } catch (error) {
      console.error("Encryption error:", error);
      setError("Encryption failed");
      setShowAlert(true);
    }
  };

  const handleCryptoDecrypt = () => {
    try {
      if (!cryptoInput) return;
      const bytes = CryptoJS.AES.decrypt(cryptoInput, cryptoSecretKey);
      const decryptedString = bytes.toString(CryptoJS.enc.Utf8);

      if (!decryptedString) {
        // Fallback or error
        setCryptoOutput("Decryption failed: Invalid key or data");
        return;
      }

      // Try to format as JSON if possible
      try {
        const parsed = JSON.parse(decryptedString);
        setCryptoOutput(JSON.stringify(parsed, null, 2));
      } catch {
        setCryptoOutput(decryptedString);
      }
    } catch (error) {
      console.error("Decryption error:", error);
      setCryptoOutput("Decryption error: Ensure the input is valid encrypted text");
    }
  };



  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ display: "flex" }}>
        {/* History Drawer */}
        <Drawer
          variant="permanent"
          anchor="left"
          sx={{
            width: 240,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: {
              width: 240,
              boxSizing: "border-box",
              backgroundColor: "#1e1e1e",
              color: "#ccc",
            },
          }}
        >
          <Box sx={{ p: 2 }}>
            <Typography variant="h6">History</Typography>
            <Button
              variant="outlined"
              color="secondary"
              size="small"
              fullWidth
              onClick={handleClearHistory}
              sx={{ mt: 1 }}
            >
              Clear History
            </Button>
          </Box>
          <Divider />
          <List dense>
            {history.map((entry) => (
              <ListItem key={entry.id} disablePadding>
                <ListItemButton onClick={() => handleRestore(entry.json)}>
                  <ListItemText
                    primary={`Entry ${new Date(entry.id).toLocaleString()}`}
                    secondary={entry.json.substring(0, 40) + "..."}
                  />
                </ListItemButton>
              </ListItem>
            ))}
            {history.length === 0 && (
              <ListItem>
                <ListItemText primary="No history yet." />
              </ListItem>
            )}
          </List>
        </Drawer>

        {/* Main Content */}
        <Container sx={{ mt: 6, width: "100%", px: { xs: 2, sm: 4, md: 6 } }}>
          <Typography variant="h4" gutterBottom>
            JSON & Base64 Toolkit
          </Typography>

          {/* Tabs */}
          <Tabs
            value={tab}
            onChange={handleTabChange}
            sx={{ mb: 2 }}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
          >
            <Tab label="Raw View" />
            <Tab label="Tree View" />
            <Tab label="Convert to Base64" />
            <Tab label="Decode from Base64" />
            <Tab label="MD5 Hash" />
            <Tab label="Markdown Preview" />
            <Tab label="Timestamp Converter" />
            <Tab label="Text Diff" />
            <Tab label="Crypto Tool" />
          </Tabs>



          {/* JSON Raw View */}
          {tab === 0 && (
            <Box
              sx={{
                height: "500px",
                border: "1px solid #555",
                borderRadius: 2,
              }}
            >
              <Editor
                height="100%"
                defaultLanguage="json"
                theme="vs-dark"
                value={jsonText}
                onChange={(value) => setJsonText(value || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "monospace",
                  scrollBeyondLastLine: false,
                  wordWrap: "on",
                }}
              />
            </Box>
          )}

          {/* JSON Tree View */}
          {tab === 1 && parsedJson && (
            <Box
              sx={{
                p: 2,
                border: "1px solid #555",
                borderRadius: 2,
                bgcolor: "#1e1e1e",
                overflowX: "auto",
                maxHeight: "600px",
              }}
            >
              <ReactJson
                src={parsedJson}
                name={null}
                theme="twilight"
                enableClipboard={false}
                displayDataTypes={false}
                displayObjectSize={false}
                collapsed={1}
              />
            </Box>
          )}
          {tab === 1 && !parsedJson && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              Cannot display Tree View. The JSON is not valid or empty.
            </Alert>
          )}

          {/* Convert to Base64 */}
          {tab === 2 && (
            <Box>
              <TextField
                label="Enter text to encode"
                multiline
                fullWidth
                minRows={6}
                value={base64Input}
                onChange={(e) => setBase64Input(e.target.value)}
                margin="normal"
                maxRows={18}
              />
              <Box display="flex" justifyContent="flex-end" mt={2}>
                <Button variant="contained" onClick={handleEncodeBase64}>
                  Convert to Base64
                </Button>
              </Box>
              {base64Output && (
                <>
                  <TextField
                    label="Base64 Output"
                    multiline
                    fullWidth
                    minRows={6}
                    value={base64Output}
                    margin="normal"
                    InputProps={{ readOnly: true }}
                    maxRows={18}
                  />
                  <Box display="flex" justifyContent="flex-end" mt={2}>
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={handleCopyBase64}
                    >
                      Copy
                    </Button>
                  </Box>
                </>
              )}
            </Box>
          )}

          {/* Decode from Base64 */}
          {tab === 3 && (
            <Box>
              <TextField
                label="Enter Base64 string to decode"
                multiline
                fullWidth
                minRows={6}
                value={base64Input}
                onChange={(e) => setBase64Input(e.target.value)}
                margin="normal"
                maxRows={18}
              />
              <Box display="flex" justifyContent="flex-end" mt={2}>
                <Button variant="contained" onClick={handleDecodeBase64}>
                  Decode from Base64
                </Button>
              </Box>
              {base64Output && (
                <>
                  <TextField
                    label="Decoded Output"
                    multiline
                    fullWidth
                    minRows={6}
                    value={base64Output}
                    margin="normal"
                    InputProps={{ readOnly: true }}
                    maxRows={18}
                  />
                  <Box display="flex" justifyContent="flex-end" mt={2}>
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={handleCopyBase64}
                    >
                      Copy
                    </Button>
                  </Box>
                </>
              )}
            </Box>
          )}
          {tab === 4 && (
            <Box>
              <TextField
                label="Enter text to hash"
                multiline
                fullWidth
                minRows={6}
                value={md5Input}
                onChange={(e) => setMd5Input(e.target.value)}
                margin="normal"
                maxRows={18}
              />
              <Box display="flex" justifyContent="flex-end" mt={2}>
                <Button variant="contained" onClick={handleMd5Convert}>
                  Compute MD5
                </Button>
              </Box>
              {md5Output && (
                <>
                  <TextField
                    label="MD5 Output"
                    multiline
                    fullWidth
                    minRows={2}
                    value={md5Output}
                    margin="normal"
                    InputProps={{ readOnly: true }}
                    sx={{
                      "& .MuiInputBase-root": {
                        maxHeight: 100,
                        overflow: "auto",
                      },
                    }}
                  />
                  <Box display="flex" justifyContent="flex-end" mt={2}>
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={() => navigator.clipboard.writeText(md5Output)}
                    >
                      Copy
                    </Button>
                  </Box>
                </>
              )}
            </Box>
          )}
          {tab === 5 && (
            <Box
              sx={{
                display: "flex",
                gap: 2,
                // flexDirection: { xs: "column", md: "row" },
                flexDirection: "column",
              }}
            >
              <Box sx={{ flex: 1 }}>
                <TextField
                  label="Markdown Input"
                  multiline
                  fullWidth
                  minRows={5}
                  value={markdownText}
                  onChange={(e) => setMarkdownText(e.target.value)}
                  variant="outlined"
                  maxRows={15}
                />
              </Box>
              <Box
                sx={{
                  flex: 1,
                  p: 2,
                  border: "1px solid #555",
                  borderRadius: 2,
                  bgcolor: "#1e1e1e",
                  color: "#fff",
                  overflowY: "auto",
                  minHeight: 300,
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Preview
                </Typography>
                <Box
                  sx={{
                    flex: 1,
                    p: 2,
                    border: "1px solid #555",
                    borderRadius: 2,
                    bgcolor: "#1e1e1e",
                    color: "#fff",
                    overflowY: "auto",
                    minHeight: 300,
                    "& table": {
                      width: "100%",
                      borderCollapse: "collapse",
                    },
                    "& th, & td": {
                      border: "1px solid #888",
                      padding: "8px",
                      textAlign: "left",
                    },
                    "& th": {
                      backgroundColor: "#333",
                    },
                    "& tr:nth-of-type(odd)": {
                      backgroundColor: "#2a2a2a",
                    },
                    "& tr:nth-of-type(even)": {
                      backgroundColor: "#1f1f1f",
                    },
                    "& tr:hover": {
                      backgroundColor: "#444",
                    },
                  }}
                >
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {markdownText}
                  </ReactMarkdown>
                </Box>
              </Box>
            </Box>
          )}

          {/* Timestamp Converter */}
          {tab === 6 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Current Timestamp
              </Typography>
              <Box display="flex" gap={2} mb={4}>
                <TextField
                  label="Current Timestamp (ms)"
                  fullWidth
                  value={currentTimestamp}
                  InputProps={{ readOnly: true }}
                  variant="outlined"
                />
                <Button
                  variant="contained"
                  onClick={handleGetCurrentTimestamp}
                  sx={{ minWidth: 200 }}
                >
                  Get Current Time
                </Button>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                Convert Timestamp
              </Typography>
              <TextField
                label="Enter timestamp (milliseconds)"
                fullWidth
                value={timestampInput}
                onChange={(e) => setTimestampInput(e.target.value)}
                margin="normal"
                placeholder="e.g., 1732467762000"
              />
              <Box display="flex" justifyContent="flex-end" mt={2}>
                <Button variant="contained" onClick={handleConvertTimestamp}>
                  Convert
                </Button>
              </Box>

              {(timestampLocalTime || timestampUtcTime) && (
                <Box mt={4}>
                  <TextField
                    label="Local Time"
                    fullWidth
                    value={timestampLocalTime}
                    margin="normal"
                    InputProps={{ readOnly: true }}
                  />
                  <TextField
                    label="UTC Time"
                    fullWidth
                    value={timestampUtcTime}
                    margin="normal"
                    InputProps={{ readOnly: true }}
                  />
                </Box>
              )}
            </Box>
          )}
          {/* Text Diff */}
          {tab === 7 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Text Diff
              </Typography>
              <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                <TextField
                  label="Original Text"
                  multiline
                  fullWidth
                  minRows={10}
                  value={diffText1}
                  onChange={(e) => setDiffText1(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  label="Changed Text"
                  multiline
                  fullWidth
                  minRows={10}
                  value={diffText2}
                  onChange={(e) => setDiffText2(e.target.value)}
                  variant="outlined"
                />
              </Box>
              <Box display="flex" justifyContent="flex-end" mb={4}>
                <Button variant="contained" onClick={handleCompare}>
                  Compare
                </Button>
              </Box>

              {diffResult.length > 0 && (
                <Box
                  sx={{
                    p: 2,
                    border: "1px solid #555",
                    borderRadius: 2,
                    bgcolor: "#1e1e1e",
                    fontFamily: "monospace",
                    whiteSpace: "pre-wrap",
                    overflowY: "auto",
                    maxHeight: "500px",
                  }}
                >
                  {diffResult.map((part, index) => {
                    const color = part.added ? "#4caf50" : part.removed ? "#f44336" : "inherit";
                    const backgroundColor = part.added ? "rgba(76, 175, 80, 0.1)" : part.removed ? "rgba(244, 67, 54, 0.1)" : "transparent";
                    const textDecoration = part.removed ? "line-through" : "none";

                    return (
                      <span
                        key={index}
                        style={{
                          color,
                          backgroundColor,
                          textDecoration,
                          display: "inline-block",
                          width: "100%",
                        }}
                      >
                        {part.value}
                      </span>
                    );
                  })}
                </Box>
              )}
            </Box>
          )}

          {/* Crypto Tool */}
          {tab === 8 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                AES Encryption / Decryption
              </Typography>
              <TextField
                label="Secret Key"
                fullWidth
                value={cryptoSecretKey}
                onChange={(e) => setCryptoSecretKey(e.target.value)}
                margin="normal"
                variant="outlined"
                type={showPassword ? "text" : "password"}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Input Data (Plain text or Encrypted string)"
                multiline
                fullWidth
                minRows={6}
                value={cryptoInput}
                onChange={(e) => setCryptoInput(e.target.value)}
                margin="normal"
                maxRows={12}
              />
              <Box display="flex" justifyContent="flex-end" gap={2} mt={2} mb={4}>
                <Button variant="contained" color="primary" onClick={handleCryptoEncrypt}>
                  Encrypt
                </Button>
                <Button variant="contained" color="secondary" onClick={handleCryptoDecrypt}>
                  Decrypt
                </Button>
              </Box>

              {cryptoOutput && (
                <Box mt={4}>
                  <Typography variant="h6" gutterBottom>
                    Result
                  </Typography>
                  <Box
                    sx={{
                      height: "300px",
                      border: "1px solid #555",
                      borderRadius: 2,
                      mb: 2
                    }}
                  >
                    <Editor
                      height="100%"
                      defaultLanguage="text"
                      theme="vs-dark"
                      value={cryptoOutput}
                      options={{
                        readOnly: true,
                        minimap: { enabled: false },
                        fontSize: 14,
                        fontFamily: "monospace",
                        scrollBeyondLastLine: false,
                        wordWrap: "on",
                      }}
                    />
                  </Box>
                  <Box display="flex" justifyContent="flex-end">
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={() => {
                        navigator.clipboard.writeText(cryptoOutput);
                        setCopySuccess(true);
                        setTimeout(() => setCopySuccess(false), 2000);
                      }}
                    >
                      Copy Result
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>
          )}



          {/* JSON Buttons */}
          {tab === 0 && (
            <Box display="flex" justifyContent="flex-end" gap={2} mt={3}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleFormat}
              >
                Format JSON
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleCopyJson}
              >
                Copy
              </Button>
            </Box>
          )}

          {/* Alerts */}
          <Snackbar
            open={showAlert}
            autoHideDuration={6000}
            onClose={() => setShowAlert(false)}
          >
            <Alert
              severity="error"
              variant="filled"
              onClose={() => setShowAlert(false)}
            >
              {error}
            </Alert>
          </Snackbar>

          <Snackbar
            open={copySuccess}
            autoHideDuration={2000}
            onClose={() => setCopySuccess(false)}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert
              severity="success"
              variant="filled"
              onClose={() => setCopySuccess(false)}
            >
              Copied to clipboard!
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
