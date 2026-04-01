import { GraduationCap } from "lucide-react";

export default function Header() {
  return (
    <header
      className="sticky top-0 z-50 w-full shadow-header"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.24 0.12 24) 0%, oklch(0.32 0.13 24) 60%, oklch(0.38 0.16 24) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-0">
        <div className="flex items-center justify-between py-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center border-2 border-white/30">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-lg leading-tight tracking-wide">
                SIMS
              </div>
              <div className="text-white/80 text-xs leading-tight">
                Symbiosis Institute of Management Studies
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1 text-sm">
            <span className="text-white/70 text-xs">
              Constituent of Symbiosis International (Deemed University)
            </span>
          </div>
        </div>
        <nav
          className="flex items-center justify-center gap-1 py-2"
          data-ocid="nav.panel"
        >
          {["Home", "About SIMS", "Programs", "Admissions", "Contact"].map(
            (item) => (
              <a
                key={item}
                href="/"
                className="px-4 py-1.5 text-sm text-white/85 hover:text-white hover:bg-white/10 rounded-md transition-colors font-medium"
                data-ocid="nav.link"
              >
                {item}
              </a>
            ),
          )}
          <button
            type="button"
            className="ml-4 px-4 py-1.5 text-sm text-white border border-white/40 hover:bg-white/10 rounded-md transition-colors font-medium"
            data-ocid="nav.login_button"
          >
            Login
          </button>
        </nav>
      </div>
    </header>
  );
}
