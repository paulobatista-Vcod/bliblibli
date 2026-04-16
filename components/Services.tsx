import { Bot, ChartNoAxesCombined, Cog, Globe, LayoutTemplate, Wrench } from 'lucide-react';

const services = [
  {
    title: 'Consultoria Tecnológica',
    items: ['Diagnóstico organizacional', 'Análise de processos', 'Planejamento de digitalização'],
    icon: Wrench,
  },
  {
    title: 'Desenvolvimento de Sistemas',
    items: ['Sistemas sob medida', 'Sistemas internos', 'Plataformas personalizadas'],
    icon: LayoutTemplate,
  },
  {
    title: 'Automação de Processos',
    items: ['Automação de relatórios', 'Automação de fluxos', 'Integrações'],
    icon: Cog,
  },
  {
    title: 'Inteligência Artificial',
    items: ['Chatbots', 'Automação com IA', 'Análise de dados'],
    icon: Bot,
  },
  {
    title: 'Sites e Aplicações',
    items: ['Sites institucionais', 'Aplicações web', 'Aplicativos'],
    icon: Globe,
  },
  {
    title: 'Painéis de Controle',
    items: ['Dashboards', 'Relatórios gerenciais', 'Monitoramento'],
    icon: ChartNoAxesCombined,
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-white py-20 md:py-24">
      <div className="section-shell">
        <h2 className="section-title">Soluções que transformam operação em resultado</h2>
        <p className="section-subtitle">
          Atuação estratégica e técnica para digitalizar, organizar, integrar e evoluir processos.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, items, icon: Icon }) => (
            <article
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1"
            >
              <Icon className="h-8 w-8 text-viaseven-secondary" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-viaseven-primary">{title}</h3>
              <ul className="mt-4 space-y-2 text-slate-600">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-viaseven-secondary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
