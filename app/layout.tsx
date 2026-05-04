import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Payment Processor Risk Monitor — Multi-processor backup for business continuity',
  description: 'Monitor your primary payment processor health and automatically route payments through backup processors when issues are detected. Built for e-commerce and SaaS businesses.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7f3cfd97-b5de-44a1-99fb-8e9a95c51bec"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
