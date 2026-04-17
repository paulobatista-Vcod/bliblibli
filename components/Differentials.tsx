const differentials = [
  'Consultoria antes da venda',
  'Soluções sob medida',
  'Estrutura enxuta',
  'Preço competitivo',
  'Atendimento próximo',
  'Tecnologia com direção estratégica',
];

export function Differentials() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="section-shell">
        <h2 className="section-title">Por que a ViaSeven</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item) => (
            <article key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <p className="font-medium text-viaseven-primary">{item}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
