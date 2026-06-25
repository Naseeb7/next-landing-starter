import Link from "next/link";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container>
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <h1 className="text-6xl font-bold">404</h1>

        <h2 className="mt-4 text-2xl font-semibold">Page not found</h2>

        <p className="mt-2 text-zinc-600">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>

        <Link href="/" className="mt-6 rounded-lg border px-4 py-2">
          Go Home
        </Link>
      </div>
    </Container>
  );
}
