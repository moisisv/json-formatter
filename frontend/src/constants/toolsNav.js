import React from "react";
import {
  Code,
  AccountTree,
  Transform,
  Fingerprint,
  Article,
  AccessTime,
  CompareArrows,
  Shield,
  Translate,
} from "@mui/icons-material";

export const TOOL_GROUPS = [
  {
    id: "json-text",
    label: "JSON & Text",
    items: [
      {
        id: "raw-json",
        index: 0,
        label: "Raw JSON",
        description: "Format, validate, and minify raw JSON payloads",
        icon: <Code />,
        keywords: ["json", "format", "validate", "minify", "editor", "raw"],
      },
      {
        id: "json-tree",
        index: 1,
        label: "JSON Tree",
        description: "Inspect parsed JSON nodes in a collapsible tree",
        icon: <AccountTree />,
        keywords: ["tree", "inspect", "nodes", "hierarchy", "json"],
      },
      {
        id: "markdown",
        index: 4,
        label: "Markdown",
        description: "Live GitHub Flavored Markdown editor and preview",
        icon: <Article />,
        keywords: ["markdown", "md", "gfm", "preview", "unescape"],
      },
      {
        id: "text-diff",
        index: 6,
        label: "Text Diff",
        description: "Compare two text or JSON blocks line by line",
        icon: <CompareArrows />,
        keywords: ["diff", "compare", "merge", "changes", "text"],
      },
    ],
  },
  {
    id: "encoding-crypto",
    label: "Encoding & Crypto",
    items: [
      {
        id: "base64",
        index: 2,
        label: "Base64",
        description: "Encode and decode UTF-8 and URL-safe Base64",
        icon: <Transform />,
        keywords: ["base64", "encode", "decode", "utf8", "urlsafe"],
      },
      {
        id: "md5",
        index: 3,
        label: "MD5 Hash",
        description: "Compute 128-bit MD5 hexadecimal checksums",
        icon: <Fingerprint />,
        keywords: ["md5", "hash", "checksum", "digest", "hex"],
      },
      {
        id: "aes-crypto",
        index: 7,
        label: "AES Crypto",
        description: "Encrypt and decrypt AES-256 cipher envelopes",
        icon: <Shield />,
        keywords: ["aes", "encrypt", "decrypt", "crypto", "cipher", "passphrase"],
      },
    ],
  },
  {
    id: "time-ai",
    label: "Time & AI",
    items: [
      {
        id: "timestamp",
        index: 5,
        label: "Timestamp",
        description: "Convert Unix epoch seconds/ms and ISO-8601 dates",
        icon: <AccessTime />,
        keywords: ["timestamp", "epoch", "unix", "date", "utc", "iso"],
      },
      {
        id: "greeklish-ai",
        index: 8,
        label: "Greeklish AI",
        description: "AI neural translation from Greeklish to accented Greek",
        icon: <Translate />,
        keywords: ["greeklish", "greek", "ai", "translate", "llm"],
      },
    ],
  },
];

export const ALL_TOOLS = TOOL_GROUPS.flatMap((group) =>
  group.items.map((item) => ({ ...item, groupLabel: group.label }))
);
