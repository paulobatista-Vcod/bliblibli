import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-[#091327] py-10 text-slate-200">
      <div className="section-shell grid gap-8 md:grid-cols-2 md:items-end">
        <div>
          <Logo variant="light" className="h-12 w-[220px]" />
          <p className="mt-4 text-sm">Soluções Tecnológicas Inteligentes</p>
          <p className="mt-1 text-sm text-slate-400">Tecnologia com direção estratégica.</p>
        </div>
        <address className="space-y-1 text-sm not-italic md:text-right">
          <p className="font-semibold text-white">Contato</p>
          <p>via7.sisasweb@gmail.com</p>
          <p>Jacarezinho - PR</p>
        </address>
      </div>
    </footer>
  );
}
