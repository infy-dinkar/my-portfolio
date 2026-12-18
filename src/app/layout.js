import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import SmoothScroll from "@/components/SmoothScroll";
import MotionProvider from "@/components/MotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL('https://dinkarthakur.com'),
  title: {
    default: "Dinkar Thakur | AI/ML Engineer",
    template: "%s | Dinkar Thakur"
  },
  description: "Dinkar Thakur is an AI/ML Engineer working on LLM fine-tuning, clinical NLP, healthcare AI and computer vision. IIT Guwahati, Data Science & AI.",
  keywords: ["AI Engineer", "ML Engineer", "LLM Fine-Tuning", "Healthcare AI", "Computer Vision", "RAG", "Dinkar Thakur"],
  authors: [{ name: "Dinkar Thakur" }],
  creator: "Dinkar Thakur",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dinkarthakur.com",
    title: "Dinkar Thakur | AI/ML Engineer",
    description: "AI/ML Engineer working on LLM fine-tuning, healthcare AI and computer vision.",
    siteName: "Dinkar Thakur Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Dinkar Thakur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinkar Thakur | AI/ML Engineer",
    description: "AI/ML Engineer working on LLM fine-tuning, healthcare AI and computer vision.",
    images: ["/profile.jpg"],
  },
  icons: {
    icon: "/profile.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MotionProvider>{children}</MotionProvider>
        <Toaster position="top-center" richColors />
        <SmoothScroll />
      </body>
    </html>
  );
}
