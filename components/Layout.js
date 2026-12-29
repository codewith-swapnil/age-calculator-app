import Link from 'next/link';
import { CONTACT_URL } from '../lib/site';

const Layout = ({ children }) => (
  <div className="flex min-h-screen flex-col bg-slate-50 text-slate-700">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
      Skip to main content
    </a>
    <header className="no-print sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-blue-700">AgeFlow</Link>
        <div className="flex gap-5 text-sm font-medium">
          <Link href="/#how-it-works" className="hover:text-blue-700">How it works</Link>
          <Link href="/#faq" className="hover:text-blue-700">FAQ</Link>
        </div>
      </nav>
    </header>

    <main id="main" className="mx-auto w-full max-w-4xl flex-grow px-4 py-10 sm:py-14">{children}</main>

    <footer className="no-print border-t border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-600">
      <p>&copy; {new Date().getFullYear()} AgeFlow. All rights reserved.</p>
      <p className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
        <Link href="/privacy-policy" className="hover:text-blue-700 hover:underline">Privacy Policy</Link>
        <Link href="/terms-of-service" className="hover:text-blue-700 hover:underline">Terms of Service</Link>
        <a href={CONTACT_URL} className="hover:text-blue-700 hover:underline">Contact</a>
      </p>
    </footer>
  </div>
);

export default Layout;
