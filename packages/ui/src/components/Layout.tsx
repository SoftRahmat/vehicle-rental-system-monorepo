import React from 'react';
import Link from 'next/link';

const Layout: React.FC<{ children: React.ReactNode; title?: string }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-base-200">
      <header className="navbar bg-base-100 shadow-md">
        <div className="flex-1 px-4">
          <Link href="/" className="text-xl font-bold">Vehicle Rental</Link>
        </div>
        <nav className="px-4">
          <Link href="/vehicles" className="btn btn-ghost">Vehicles</Link>
        </nav>
      </header>
      <main className="p-6">{children}</main>
      <footer className="p-4 text-center text-sm">© Vehicle Rental</footer>
    </div>
  );
};

export default Layout;
