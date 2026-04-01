import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background:
          "linear-gradient(135deg, oklch(0.18 0.1 24) 0%, oklch(0.28 0.13 24) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white/80">
          <div>
            <div className="text-white font-bold text-lg mb-2">SIMS Pune</div>
            <div className="text-sm leading-relaxed">
              Symbiosis Institute of Management Studies
              <br />
              Gram: Lavale, Tal: Mulshi,
              <br />
              Dist: Pune - 411 115
              <br />
              Tel: (020) 39116200
              <br />
              Fax: (020) 39116201
            </div>
          </div>
          <div>
            <div className="text-white font-bold text-lg mb-2">Quick Links</div>
            <ul className="space-y-1 text-sm">
              {[
                "Home",
                "About SIMS",
                "MBA Programme",
                "Admissions 2026-28",
                "Faculty",
                "Placements",
                "Contact Us",
              ].map((link) => (
                <li key={link}>
                  <span className="hover:text-white transition-colors cursor-pointer">
                    → {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-white font-bold text-lg mb-2">
              Connect With Us
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-white" />
                </button>
              ))}
            </div>
            <div className="mt-4 text-sm">
              <div className="font-medium text-white">Website</div>
              <a
                href="https://www.sims.edu"
                className="hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.sims.edu
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-white/50 text-xs">
          <span>
            © {year} Symbiosis Institute of Management Studies, Pune. All Rights
            Reserved.
          </span>
          <span>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="underline hover:text-white/70 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
