import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { HeroShowcase } from "./components/HeroShowcase";
import { ProductSuiteBento } from "./components/ProductSuiteBento";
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
    <div className="min-h-screen flex flex-col selection:bg-[var(--accent-champagne)]/25">
      {/* Minimalist Glass Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between border-x border-[var(--border-hairline)] px-5">
          <a href="#" className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="Curu Labs" className="h-6 w-6 rounded-md" />
            <span className="font-semibold tracking-tight text-sm">Curu Labs</span>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium text-[var(--text-secondary)] md:flex">
            <a href="#products" className="transition hover:text-[var(--text-primary)]">
              产品矩阵
            </a>
            <a href="#architecture" className="transition hover:text-[var(--text-primary)]">
              技术架构
            </a>
            <a href="#hub" className="transition hover:text-[var(--text-primary)]">
              岗位集市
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
              className="cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <a
              href="https://github.com/curu-labs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium transition hover:border-[var(--border-strong)]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <HeroShowcase />
        <ProductSuiteBento />
        <ArchitectureExplorer />
        <HubMarketplace />
        <QuickstartSection />
      </main>

      <footer className="border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-x border-[var(--border-hairline)] px-5 py-8">
          <div className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="" className="h-4 w-4 rounded-xs opacity-80" />
            <span>
              <strong className="font-medium text-[var(--text-secondary)]">Curu Labs</strong> ·{" "}
              <span className="font-serif-editorial italic text-sm text-[var(--accent-champagne)]">
                Craft born of mind and will.
              </span>
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px]">
            <a
              href="https://github.com/curu-labs/vbot"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)] transition"
            >
              vbot
            </a>
            <a
              href="https://github.com/curu-labs/vbot-hub"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)] transition"
            >
              vbot-hub
            </a>
            <a
              href="https://github.com/curu-labs/vbot-deploy"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)] transition"
            >
              vbot-deploy
            </a>
            <span className="text-[var(--border-strong)]">·</span>
            <span>MIT License</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
