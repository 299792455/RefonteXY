import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-8 py-6 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        {/* Bloc gauche : logo + baseline */}
        <div>
          <div className="mb-1 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-xs font-bold text-white">
              XY
            </div>
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-900">
              Web Services
            </span>
          </div>
          <p className="text-xs text-slate-400">
            © {year} XY Web Services — Chatbots Instagram &amp; sites vitrines.
          </p>
        </div>

        {/* Bloc droit : liens rapides */}
        <div className="flex flex-wrap items-center gap-4 text-xs md:gap-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Accueil
          </Link>
          <Link
            href="/expertises/chatbots-instagram"
            className="hover:text-blue-600 transition-colors"
          >
            Chatbots Instagram
          </Link>
          <Link
            href="/expertises/sites-vitrines"
            className="hover:text-blue-600 transition-colors"
          >
            Sites vitrines
          </Link>
          <Link
            href="/expertises/seo"
            className="hover:text-blue-600 transition-colors"
          >
            SEO
          </Link>
          <Link
            href="/contact"
            className="font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
