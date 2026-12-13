interface FooterProps {
  onOpenEditor: () => void;
}

export function Footer({ onOpenEditor }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#05070D] py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-slate-400">
        <p>
          Ajay Maliram Varhade · B.Tech AI &amp; Data Science · Pune, India
        </p>

        <div className="flex items-center gap-6">
          <a href="#home" className="hover:text-white transition-colors">
            Back to Top
          </a>
          <button
            type="button"
            onClick={onOpenEditor}
            className="text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            Customize Portfolio
          </button>
        </div>
      </div>
    </footer>
  );
}
