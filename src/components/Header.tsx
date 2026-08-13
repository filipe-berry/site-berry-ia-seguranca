import Image from "next/image";
import Link from "next/link";
import { brands } from "@/lib/brands";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logos/berry-logo.png"
            alt="Berry"
            width={140}
            height={40}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-berry-purple md:flex">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href={brand.href}
              className="transition hover:text-berry-orange"
            >
              {brand.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/berry-ia#contato"
          className="rounded-full bg-berry-purple px-5 py-2 text-sm font-semibold text-white transition hover:bg-berry-purple-dark"
        >
          Falar com a Berry
        </Link>
      </div>
    </header>
  );
}
