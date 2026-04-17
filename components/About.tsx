export function About() {
  return (
    <section id="sobre" className="bg-white py-20 md:py-24">
      <div className="section-shell">
        <h2 className="section-title">Consultoria Estratégica</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            'A ViaSeven é uma consultoria em tecnologia da informação especializada na identificação de desafios operacionais e no desenvolvimento de soluções tecnológicas sob medida.',
            'Por meio de um diagnóstico estratégico, analisamos processos, identificamos gargalos e desenvolvemos soluções estruturadas, alinhadas às necessidades reais de cada organização.',
            'Nosso objetivo é transformar tecnologia em eficiência, organização e crescimento sustentável.',
            'Quando bem aplicada, a tecnologia deixa de ser apenas uma ferramenta e passa a ser uma vantagem estratégica.',
          ].map((text) => (
            <article
              key={text}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5"
            >
              <p className="leading-relaxed text-slate-700">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
