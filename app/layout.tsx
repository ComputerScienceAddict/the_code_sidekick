import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://thecodesidekick.org'),
  title: "The Code Sidekick — Live coding classes | thecodesidekick.org",
  description: "Live coding classes and one-on-one tutoring. Python, web dev, Java, Scratch, and AI agents. thecodesidekick.org",
  openGraph: {
    url: 'https://thecodesidekick.org',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-white text-[#1d1d1f] font-sans">
        {children}
      </body>
    </html>
  );
}
