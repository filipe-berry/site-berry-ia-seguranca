import Image from "next/image";
import type { Brand } from "@/lib/brands";

export default function BrandPlaceholder({ brand }: { brand: Brand }) {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <Image
          src={brand.logo}
          alt={brand.name}
          width={260}
          height={72}
          className="mx-auto h-12 w-auto object-contain"
        />
        <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-berry-orange">
          {brand.tagline}
        </p>
        <p className="mx-auto mt-6 max-w-xl text-lg text-berry-purple/70">
          {brand.description}
        </p>
        <p className="mt-10 text-sm text-berry-purple/40">
          Página em construção.
        </p>
      </section>
    </main>
  );
}
