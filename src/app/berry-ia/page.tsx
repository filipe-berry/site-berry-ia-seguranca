import Image from "next/image";
import Link from "next/link";

export default function BerryIAPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <Image
          src="/logos/berry-ia-logo-sub.png"
          alt="Berry.IA — Inteligência que conecta e transforma"
          width={320}
          height={100}
          className="mx-auto h-16 w-auto object-contain"
        />
        <p className="mx-auto mt-6 max-w-xl text-lg text-berry-purple/70">
          A Berry.IA é a plataforma de inteligência artificial da Berry:
          conecta os dados reais da sua empresa a múltiplos modelos de IA
          para gerar respostas e recomendações contextualizadas.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/berry-ia/seguranca"
            className="rounded-full bg-berry-purple px-6 py-3 text-sm font-semibold text-white transition hover:bg-berry-purple-dark"
          >
            Segurança & IA
          </Link>
          <a
            id="contato"
            href="#"
            className="rounded-full border border-berry-purple/20 px-6 py-3 text-sm font-semibold text-berry-purple transition hover:border-berry-purple/40"
          >
            Falar com a equipe
          </a>
        </div>
        <p className="mt-10 text-sm text-berry-purple/40">
          Página em construção.
        </p>
      </section>
    </main>
  );
}
