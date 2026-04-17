import { AlertTriangle, BarChart3, Link2Off, MessagesSquare, Sheet, Workflow } from 'lucide-react';

const challenges = [
  {
    title: 'Processos Desorganizados',
    text: 'Fluxos manuais, retrabalho e dificuldade de controle operacional.',
    icon: Workflow,
  },
  {
    title: 'Falta de Integração',
    text: 'Sistemas isolados e informações dispersas entre equipes.',
    icon: Link2Off,
  },
  {
    title: 'Ausência de Indicadores',
    text: 'Dificuldade para acompanhar resultados e tomar decisões estratégicas.',
    icon: BarChart3,
  },
  {
    title: 'Excesso de Planilhas',
    text: 'Controle descentralizado e risco de inconsistências.',
    icon: Sheet,
  },
  {
    title: 'Comunicação Ineficiente',
    text: 'Fluxos de comunicação desorganizados entre equipes e setores.',
    icon: MessagesSquare,
  },
  {
    title: 'Crescimento sem Estrutura',
    text: 'Aumento da demanda sem organização tecnológica adequada.',
    icon: AlertTriangle,
  },
];

export function Challenges() {
  return (
    <section id="desafios" className="bg-slate-50 py-20 md:py-24">
      <div className="section-shell">
        <h2 className="section-title">Desafios Tecnológicos das Organizações</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map(({ title, text, icon: Icon }) => (
            <article
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-viaseven-secondary/40"
            >
              <Icon className="h-8 w-8 text-viaseven-secondary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-viaseven-primary">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <p className="section-subtitle mt-8">
          Esses desafios são comuns em organizações em crescimento e podem ser resolvidos com
          uma abordagem tecnológica estratégica.
        </p>
      </div>
    </section>
  );
}
