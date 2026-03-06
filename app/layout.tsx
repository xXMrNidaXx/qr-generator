import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'QR Code Generator - Create QR Codes Instantly', description: 'Generate QR codes for URLs, text, WiFi, and more. Download as PNG or SVG. Free, no signup.' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="bg-gray-950 text-white min-h-screen">{children}</body></html>
}
