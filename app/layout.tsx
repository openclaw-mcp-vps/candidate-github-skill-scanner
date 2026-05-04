import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Skill Scanner – Analyze Candidate Coding Ability",
  description: "Scan GitHub profiles to assess real coding skills, framework experience, and contribution quality vs resume claims."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="13d6657e-4049-4e4c-bc59-e5965548587e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
