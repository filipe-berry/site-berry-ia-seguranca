import Image from "next/image";
import Link from "next/link";
import { brands } from "@/lib/brands";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-black/5 bg-[#1b1030] text-white/80">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Image
              src="/logos/berry-icon.png"
              alt="Berry"
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <p className="mt-4 text-sm text-white/60">
              Um ecossistema de soluções para conectar dados, pessoas e
              inteligência artificial na sua empresa.
            </p>
          </div>

          {brands.map((brand) => (
            <div key={brand.slug}>
              <h3 className="text-sm font-semibold text-white">
                {brand.name}
              </h3>
              <p className="mt-2 text-sm text-white/60">{brand.tagline}</p>
              <Link
                href={brand.href}
                className="mt-3 inline-block text-sm font-medium text-berry-orange hover:underline"
              >
                Saiba mais →
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Berry. Todos os direitos reservados.</span>
          <span>[e-mail de contato a definir]</span>
        </div>
      </div>
    </footer>
  );
}
