import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="notice tone-ink">
      <h1 className="display display--md">Page not found </h1>
      <p className="lead">That address doesn&apos;t exist on this site.</p>
      <Link className="btn" href="/"><span className="btn-label">Back to the portfolio</span></Link>
    </main>
  );
}
