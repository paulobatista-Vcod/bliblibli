import { Logo } from './Logo';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-viaseven-primary pt-32 text-white md:pt-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(28,63,122,0.45),_transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:46px_46px] opacity-20" />
      <div className="section-shell relative pb-24 pt-12 md:pb-28">
        <div className="fade-in max-w-3xl space-y-7">
          <Logo variant="light" priority className="h-14 w-[250px] sm:h-16 sm:w-[320px]" />

          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Soluções Tecnológicas Inteligentes
          </p>

          <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
            Estratégia. Tecnologia. Soluções Confiáveis.
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-slate-200 md:text-xl">
            A ViaSeven desenvolve soluções tecnológicas inteligentes para organizações que
            precisam de mais eficiência, controle, integração e crescimento sustentável.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contato"
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-viaseven-primary transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Solicitar diagnóstico
            </a>
            <a
              href="#servicos"
              className="rounded-md border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Conhecer soluções
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
