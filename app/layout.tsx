import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'InterviewAI Pro — AI-Powered Interview Preparation',
  description: 'Practice realistic interviews, receive instant AI feedback, and improve your confidence with an AI-powered interview coach. Ace your next interview.',
  keywords: ['interview preparation', 'AI interview', 'job interview practice', 'interview coach', 'technical interview'],
  authors: [{ name: 'InterviewAI Pro' }],
  openGraph: {
    title: 'InterviewAI Pro — AI-Powered Interview Preparation',
    description: 'Practice realistic interviews, receive instant feedback, and improve your confidence with an AI-powered interview coach.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-[#020B18]">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(10, 20, 40, 0.95)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              color: '#F0F4FF',
              backdropFilter: 'blur(20px)',
            },
          }}
        />
      </body>
    </html>
  );
}
