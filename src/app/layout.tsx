import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import { ContainerProvider } from "@/contexts/ContainerContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "nxfs.no - Homeserver Dashboard",
  description: "Modern dashboard for managing your homeserver containers and applications",
  keywords: ["homeserver", "dashboard", "docker", "containers", "nxfs.no", "self-hosted"],
  authors: [{ name: "nxfs.no" }],
  openGraph: {
    title: "nxfs.no - Homeserver Dashboard",
    description: "Modern dashboard for managing your homeserver containers and applications",
    url: "https://nxfs.no",
    siteName: "nxfs.no",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "nxfs.no - Homeserver Dashboard",
    description: "Modern dashboard for managing your homeserver containers and applications",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ContainerProvider>
            {children}
            <Toaster />
          </ContainerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
