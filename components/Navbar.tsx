import { Logo } from './Logo';

const links = [
  ['Sobre', '#sobre'],
  ['Desafios', '#desafios'],
  ['Serviços', '#servicos'],
  ['Método', '#metodo'],
  ['Contato', '#contato'],
] as const;

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-viaseven-primary/85 backdrop-blur-md">
      <nav className="section-shell flex h-20 items-center justify-between">
        <a href="#hero" aria-label="Voltar ao início" className="inline-flex items-center">
          <Logo variant="light" className="h-10 w-[170px] sm:h-12 sm:w-[210px]" />
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="text-sm font-medium text-slate-100 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-viaseven-primary"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="rounded-md border border-white/35 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-viaseven-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          Solicitar diagnóstico
        </a>
      </nav>
    </header>
  );
}
