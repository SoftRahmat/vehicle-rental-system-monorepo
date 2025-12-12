// apps/client/app/layout.tsx
import './globals.css';
import Providers from './providers'; // client component

export const metadata = {
  title: 'Vehicle Rental - Client'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Providers is a client component that creates QueryClient on the client */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
