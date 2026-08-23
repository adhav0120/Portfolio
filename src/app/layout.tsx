import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Interactive 3D portfolio & research lab of Dr. Aura Vance, Principal AI/ML Systems Engineer & Neural Field Architect. Specializing in high-dimensional manifold projections, GPGPU neural particle dynamics, and real-time edge inference.",
  keywords: ["AI Systems", "Machine Learning", "Neural Fields", "WebGL", "GPGPU", "WebGPU", "Transformer Architecture", "Deep Learning Research"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#030307] text-[#e2e8f0] font-mono selection:bg-[#00f5d4]/30 selection:text-[#00f5d4] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

