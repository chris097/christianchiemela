import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';
import Seo from '@/components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex />
      <section className="container-page flex min-h-[70vh] flex-col items-start justify-center pt-32">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-5xl font-medium tracking-tight md:text-7xl">This page doesn&apos;t exist.</h1>
        <p className="mt-5 max-w-lg text-lg">The link may be broken, or the page may have moved.</p>
        <Link href="/" className="btn-primary mt-10 h-12 px-6">
          <FiArrowLeft aria-hidden /> Back home
        </Link>
      </section>
    </>
  );
}
