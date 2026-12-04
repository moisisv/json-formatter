import React from "react";
import ThemeRegistry from "../components/ThemeRegistry";
import "./globals.css";

export const metadata = {
  title: "DevSuite Toolkit — Enterprise JSON, Crypto & Developer Utilities",
  description:
    "High-density developer observability & utility console for JSON formatting, tree inspection, Base64 encoding, AES-256 cryptography, MD5 hashing, Markdown previewing, diffs, and AI translation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
