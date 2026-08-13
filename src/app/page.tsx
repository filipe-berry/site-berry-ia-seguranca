import Image from "next/image";
import Link from "next/link";
import { brands } from "@/lib/brands";

export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff8f2] to-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <Image
            src="/logos/berry-icon.png"
            alt="Berry"
            width={72}
            height={72}
            className="mx-auto mb-6 h-16 w-16"
          />
          <h1 className="text-4xl font-bold tracking-tight text-berry-purple sm:text-5xl">
            Um ecossistema de{" "}
            <span className="berry-gradient-text">dados, gestão e IA</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-berry-purple/70">
            A Berry reúne três frentes complementares para levar sua empresa
            da informação à decisão: análise de dados, consultoria
            especializada e inteligência artificial aplicada.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href={brand.href}
              className="group flex flex-col rounded-2xl border border-black/5 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={200}
                height={56}
                className="h-10 w-auto object-contain object-left"
              />
              <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-berry-orange">
                {brand.tagline}
              </p>
              <p className="mt-3 flex-1 text-sm text-berry-purple/70">
                {brand.description}
              </p>
              <span className="mt-6 text-sm font-semibold text-berry-purple group-hover:text-berry-orange">
                Conhecer {brand.name} →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
