import React from "react";
import ThemeRegistry from "../components/ThemeRegistry";
import "./globals.css";

export const metadata = {
  title: "JSON & Base64 Toolkit",
  description: "A premium toolkit for JSON formatting, Base64 encoding/decoding, cryptography, MD5, and timestamps.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Load Inter font from Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
