import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { HeroShowcase } from "./components/HeroShowcase";
import { ArchitectureExplorer } from "./components/ArchitectureExplorer";
import { HubMarketplace } from "./components/HubMarketplace";
import { QuickstartSection } from "./components/QuickstartSection";

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const saved = localStorage.getItem("curu-theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("curu-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("curu-theme", "light");
    }
  }, [dark]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="Curu Labs" className="h-7 w-7 rounded-lg" />
            <span className="font-semibold tracking-tight text-base">Curu Labs</span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-[var(--text-secondary)] md:flex">
            <a href="#architecture" className="transition hover:text-[var(--text-primary)]">
              架构与安全
            </a>
            <a href="#hub" className="transition hover:text-[var(--text-primary)]">
              岗位与技能集市
            </a>
            <a href="#quickstart" className="transition hover:text-[var(--text-primary)]">
              快速部署
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="切换深浅色主题"
              className="cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="https://github.com/curu-labs"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium transition hover:border-[var(--accent-gold)]"
            >
              GitHub 组织
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <HeroShowcase />
        <ArchitectureExplorer />
        <HubMarketplace />
        <QuickstartSection />
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-8 text-xs text-[var(--text-muted)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5">
          <div>
            <span className="font-medium text-[var(--text-secondary)]">Curu Labs</span> · Craft born
            of mind and will. Released under the MIT License.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/curu-labs/vbot"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)]"
            >
              vbot
            </a>
            <a
              href="https://github.com/curu-labs/vbot-hub"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)]"
            >
              vbot-hub
            </a>
            <a
              href="https://github.com/curu-labs/vbot-deploy"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)]"
            >
              vbot-deploy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
