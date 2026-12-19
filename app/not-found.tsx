import Link from 'next/link';

/**
 * Rendered inside the DocsLayout grid from app/layout.tsx. It has to claim the main grid area like DocsPage does,
 * otherwise it gets auto-placed into a cell outside the content card
 */
export default function NotFound() {
  return (
    <main className="[grid-area:main] flex flex-col items-center justify-center gap-4 min-h-[60vh] px-4 py-6 text-center">
      <h1 className="text-xl font-medium text-fd-foreground">404 | This page could not be found.</h1>
      <Link href="/" className="text-sm text-fd-muted-foreground underline underline-offset-4 hover:text-fd-foreground">
        Back to the docs
      </Link>
    </main>
  );
}
