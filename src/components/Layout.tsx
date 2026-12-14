import React, { ReactNode } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';

const Layout = ({ children }: { children: ReactNode }) => (
  <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-zinc-50 focus:px-4 focus:py-2 focus:text-sm focus:text-zinc-900"
    >
      Skip to content
    </a>
    <Header />
    <main id="main" className="relative">
      {children}
    </main>
    <Footer />
  </>
);

export default Layout;
