import React from "react";
import ThemeRegistry from "../components/ThemeRegistry";
import "./globals.css";

export const metadata = {
  title: "DevSuite Toolkit — Modern JSON, Crypto & Developer Utilities",
  description: "A premium glassmorphic toolkit for JSON formatting, Base64 encoding/decoding, AES cryptography, MD5 hashing, Markdown previewing, and developer utilities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Load Inter & JetBrains Mono fonts from Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
