import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeSimilar – Detect Code Plagiarism with AST Analysis",
  description: "Detect structural code similarity in programming assignments beyond copy-paste. Built for CS instructors and coding bootcamp teachers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="01956d48-f739-42ef-be55-6c9b665da8a7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
