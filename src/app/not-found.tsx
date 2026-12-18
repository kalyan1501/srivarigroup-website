import { Container, ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-[70dvh] place-items-center bg-navy text-white">
      <Container className="text-center">
        <p className="font-display leading-none text-gold t-hero">404</p>
        <h1 className="font-display mt-2 t-h2">This page isn&apos;t on the site plan</h1>
        <p className="t-body mx-auto mt-5 max-w-md text-white/70">The page may have moved. Head back home or browse our products.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="gold">
            Back home
          </ButtonLink>
          <ButtonLink href="/products" variant="outline-light">
            Products
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
