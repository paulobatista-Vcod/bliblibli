const steps = [
  {
    title: 'Diagnóstico',
    text: 'Compreensão da realidade operacional, identificação de gargalos e análise das necessidades tecnológicas.',
  },
  {
    title: 'Planejamento de Solução',
    text: 'Definição da melhor abordagem tecnológica, alinhada aos objetivos e à realidade da organização.',
  },
  {
    title: 'Desenvolvimento',
    text: 'Construção de soluções tecnológicas sob medida, com foco em eficiência e confiabilidade.',
  },
  {
    title: 'Implementação e Evolução',
    text: 'Implantação das soluções e acompanhamento estratégico para evolução contínua.',
  },
  {
    title: 'Resultados',
    text: 'Eficiência operacional, organização estruturada e crescimento sustentável.',
  },
];

export function Method() {
  return (
    <section id="metodo" className="bg-viaseven-primary py-20 text-white md:py-24">
      <div className="section-shell">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Método ViaSeven</h2>
        <p className="mt-4 max-w-3xl text-lg text-slate-200">
          Diagnóstico → Proposta → Desenvolvimento → Implementação → Suporte
        </p>

        <ol className="mt-10 grid gap-5 lg:grid-cols-5">
          {steps.map((step, idx) => (
            <li
              key={step.title}
              className={`rounded-xl border p-5 shadow-soft ${
                step.title === 'Resultados'
                  ? 'border-white/55 bg-white text-viaseven-primary'
                  : 'border-white/20 bg-white/5'
              }`}
            >
              <span
                className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                  step.title === 'Resultados' ? 'text-viaseven-secondary' : 'text-slate-300'
                }`}
              >
                Etapa {idx + 1}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  step.title === 'Resultados' ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
