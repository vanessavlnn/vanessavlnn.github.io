import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "../styles/globals.css"
import PageLoader from "@/components/PageLoader"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://vanessavlnn.github.io"),
  title: {
    default: "Vanessa Valendhita Santoso | Portfolio",
    template: "%s | Vanessa Portfolio",
  },
  description:
    "Personal portfolio of Vanessa Valendhita Santoso — Informatics student at Universitas Multimedia Nusantara exploring software development, machine learning, and creative technology.",
  keywords: [
    "Vanessa Valendhita Santoso",
    "vanessa.dev",
    "Portfolio",
    "Informatics",
    "Software Developer",
    "Machine Learning",
    "Computer Vision",
    "Universitas Multimedia Nusantara",
  ],
  authors: [{ name: "Vanessa Valendhita Santoso" }],
  creator: "Vanessa Valendhita Santoso",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Vanessa Valendhita Santoso | Portfolio",
    description:
      "Informatics student exploring software development, machine learning, and creative technology.",
    siteName: "Vanessa Portfolio",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "Vanessa Valendhita Santoso Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vanessa Valendhita Santoso | Portfolio",
    description:
      "Informatics student exploring software development, machine learning, and creative technology.",
    images: ["/images/hero.png"],
  },
  icons: {
    icon: "/images/hero.png",
    shortcut: "/images/hero.png",
    apple: "/images/hero.png",
  },
  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background text-text-primary">
      <body className={`${poppins.className} antialiased bg-background text-text-primary min-h-screen`}>
        <PageLoader />
        {children}
      </body>
    </html>
  )
}
