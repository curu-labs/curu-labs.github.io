import { useEffect, useState } from "react";
import {
  type BotSpecPackage,
  FALLBACK_BOT_SPECS,
  FALLBACK_CATALOG,
  FALLBACK_MCP_SPECS,
  FALLBACK_SKILL_MARKDOWN,
  type HubCatalog,
  type McpSpecPackage,
} from "./hubSnapshot";
import { type BotRules, RAW_HUB_BASE } from "./hub";

export interface HubState {
  catalog: HubCatalog;
  specs: Record<string, BotSpecPackage>;
  live: boolean;
}

/**
 * The built-in snapshot renders on the first frame; the live catalog and every bot spec are then
 * fetched from curu-labs/vbot-hub and replace it. Any failed request keeps the snapshot.
 */
export function useHub(): HubState {
  const [state, setState] = useState<HubState>({ catalog: FALLBACK_CATALOG, specs: FALLBACK_BOT_SPECS, live: false });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${RAW_HUB_BASE}/catalog.json`);
        if (!res.ok) return;
        const catalog = (await res.json()) as HubCatalog;
        if (!Array.isArray(catalog?.bots) || !Array.isArray(catalog?.skills)) return;
        const entries = await Promise.all(
          catalog.bots.map(async (b) => {
            try {
              const r = await fetch(`${RAW_HUB_BASE}/${b.path}`);
              if (r.ok) return [b.id, (await r.json()) as BotSpecPackage] as const;
            } catch {
              /* keep snapshot for this one */
            }
            return [b.id, FALLBACK_BOT_SPECS[b.id]] as const;
          }),
        );
        const specs = Object.fromEntries(entries.filter((e): e is readonly [string, BotSpecPackage] => !!e[1]));
        if (!cancelled) setState({ catalog: { ...catalog, mcp: catalog.mcp ?? FALLBACK_CATALOG.mcp }, specs, live: true });
      } catch {
        /* offline: the snapshot stays */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

export function rulesFrom({ catalog, specs }: HubState): BotRules[] {
  return catalog.bots
    .filter((b) => specs[b.id])
    .map((b) => ({
      id: b.id,
      name: b.name,
      requireRules: specs[b.id].require_rules ?? [],
      tools: specs[b.id].tools_allowlist ?? null,
    }));
}

export async function fetchSkillMarkdown(name: string, path: string): Promise<string> {
  try {
    const r = await fetch(`${RAW_HUB_BASE}/${path}`);
    if (r.ok) return await r.text();
  } catch {
    /* fall through */
  }
  return FALLBACK_SKILL_MARKDOWN[name] ?? "";
}

export async function fetchMcpSpec(slug: string, path: string): Promise<McpSpecPackage | null> {
  try {
    const r = await fetch(`${RAW_HUB_BASE}/${path}`);
    if (r.ok) return (await r.json()) as McpSpecPackage;
  } catch {
    /* fall through */
  }
  return FALLBACK_MCP_SPECS[slug] ?? null;
}
