import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blood Pressure Pattern Analyzer",
  description: "Track blood pressure patterns and predict health risks. Identify triggers, get early warning alerts, and take control of your cardiovascular health."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="858f2205-b082-4c47-9bad-3e7542aea60f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
