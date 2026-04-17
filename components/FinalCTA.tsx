export function FinalCTA() {
  return (
    <section id="contato" className="bg-viaseven-primary py-20 text-white md:py-24">
      <div className="section-shell text-center">
        <h2 className="mx-auto max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
          Transforme tecnologia em eficiência, organização e crescimento.
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">
          A ViaSeven ajuda organizações a estruturarem processos, integrarem informações e
          desenvolverem soluções tecnológicas sob medida para sua realidade.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:via7.sisasweb@gmail.com?subject=Solicitar%20diagnóstico"
            className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-viaseven-primary transition hover:bg-slate-200"
          >
            Solicitar diagnóstico
          </a>
          <a
            href="mailto:via7.sisasweb@gmail.com"
            className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Falar com a ViaSeven
          </a>
        </div>
      </div>
    </section>
  );
}
