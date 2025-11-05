import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { DevToolsBlocker } from '@/components/dev-tools-blocker';

export const metadata: Metadata = {
  title: 'AI DCCPE',
  description: 'Proactively identify and retain high-value customers at risk of cancellation, directly boosting Annual Recurring Revenue (ARR).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased")}>
        <DevToolsBlocker />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
