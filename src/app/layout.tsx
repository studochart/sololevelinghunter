import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solo Leveling Hunter | Rise to the Top",
  description: "Track your quests, level up your stats, and become the Greatest Hunter with the Solo Leveling Hunter app.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
