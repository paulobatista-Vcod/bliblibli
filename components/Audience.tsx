const audience = {
  privadas: ['Clínicas', 'Escritórios', 'Escolas', 'Imobiliárias', 'Empresas de serviços'],
  publicas: ['Prefeituras', 'Associações', 'Cooperativas'],
};

export function Audience() {
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="section-shell">
        <h2 className="section-title">Para quem desenvolvemos soluções</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-viaseven-primary">
              Empresas e organizações privadas
            </h3>
            <ul className="mt-4 space-y-2 text-slate-600">
              {audience.privadas.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-viaseven-primary">
              Instituições públicas e entidades
            </h3>
            <ul className="mt-4 space-y-2 text-slate-600">
              {audience.publicas.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
