import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/nav/Navbar";
import MobileNav from "@/components/nav/MobileNav";
import Sidebar from "@/components/nav/Sidebar";
import ShellDetector from "@/components/ShellDetector";
import { ClerkProvider } from "@clerk/nextjs";
import InstallAppPrompt from "@/components/InstallAppPrompt";

export const viewport: Viewport = {
  themeColor: '#059669',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Job AI — Career Readiness Platform",
  description: "Free certification courses, AI career coaching, and job matching for students and job seekers.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="antialiased">
        <body>
          <AppShell>{children}</AppShell>
          <InstallAppPrompt />
        </body>
      </html>
    </ClerkProvider>
  );
}

function AppShell({ children }: { children: React.ReactNode }) {
  // The homepage (landing page) renders without the app shell.
  // All other pages get the Sidebar + Navbar + MobileNav chrome.
  // We detect homepage by checking if the path is "/" using a client component.
  return <ShellDetector>{children}</ShellDetector>;
}
