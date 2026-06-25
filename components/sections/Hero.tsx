import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium text-zinc-500">
            Next.js Starter
          </p>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Build Landing Pages Faster
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
            A reusable starter template with Next.js, TypeScript, Tailwind CSS
            and Framer Motion.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Button>Get Started</Button>

            <Button variant="outline">Learn More</Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
