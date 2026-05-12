import './globals.css';

export const metadata = {
  title: 'EGS Capital Limited | Global Investment & Advisory Firm',
  description: 'EGS Capital Limited is a global investment and advisory firm offering financial solutions, wealth management, and capital growth services to clients worldwide.',
  icons: {
    icon: 'https://www.egscapitalltd.com/images/egs-favicon.png',
    apple: 'https://www.egscapitalltd.com/images/egs-favicon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}