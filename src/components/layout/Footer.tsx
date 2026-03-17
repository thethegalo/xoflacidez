import { Logo } from '@/components/Logo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full bg-secondary">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <Logo />
        <p className="text-center text-sm text-secondary-foreground">
          © {currentYear} RejuvaShape. Todos os direitos reservados.
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-sm text-secondary-foreground hover:underline">Política de Privacidade</a>
          <a href="#" className="text-sm text-secondary-foreground hover:underline">Termos de Uso</a>
        </div>
      </div>
    </footer>
  );
}
