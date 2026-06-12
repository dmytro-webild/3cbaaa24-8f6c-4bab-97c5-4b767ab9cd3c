import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'StudyGenius AI | AI-Powered Learning Platform',
  description: 'Unlock your academic potential with StudyGenius AI. Featuring an AI Tutor, Flashcard & Quiz Generators, and personalized Study Planner. Revolutionize your learning experience.',
  keywords: ["AI study, AI tutor, flashcard generator, quiz generator, study planner, progress tracking, notes summarizer, online learning, academic tools, student success"],
  openGraph: {
    "title": "StudyGenius AI | AI-Powered Learning Platform",
    "description": "Unlock your academic potential with StudyGenius AI. Featuring an AI Tutor, Flashcard & Quiz Generators, and personalized Study Planner. Revolutionize your learning experience.",
    "url": "https://www.studygeniusai.com",
    "siteName": "StudyGenius AI",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/person-using-ar-technology-perform-their-occupation_23-2151137417.jpg",
        "alt": "AI-Powered Learning Platform"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "StudyGenius AI | AI-Powered Learning Platform",
    "description": "Unlock your academic potential with StudyGenius AI. Featuring an AI Tutor, Flashcard & Quiz Generators, and personalized Study Planner. Revolutionize your learning experience.",
    "images": [
      "http://img.b2bpic.net/free-photo/person-using-ar-technology-perform-their-occupation_23-2151137417.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
