import { type CSSProperties, useEffect, useState } from "react";
import { botSummary, downloadText, HUB_BLOB_BASE, SKILL_SHORT } from "../data/hub";
import type { CatalogBotEntry, CatalogMcpEntry, CatalogSkillEntry, McpSpecPackage } from "../data/hubSnapshot";
import { fetchMcpSpec, fetchSkillMarkdown, type HubState } from "../data/useHub";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const MCP_KIND_LABEL: Record<string, string> = {
  mcp_http: "Streamable HTTP MCP",
  github: "GitHub 零密钥桥接",
  gitea: "Gitea 零密钥桥接",
  coder: "K8s Coder 工作区桥接",
};

function BotDetail({ entry, hub }: { entry: CatalogBotEntry; hub: HubState }) {
  const spec = hub.specs[entry.id];
  const [raw, setRaw] = useState(false);
  if (!spec) {
    return (
      <div className="detail">
        <a className="link" href={`${HUB_BLOB_BASE}/${entry.path}`}>在 GitHub 上查看 {entry.path}</a>
      </div>
    );
  }
  const json = JSON.stringify(spec, null, 2);
  return (
    <div className="detail" id={`bot-${entry.id}`}>
      <p className="detail__text">{spec.instructions}</p>
      <dl>
        <dt>需要你批准</dt>
        <dd>{spec.require_rules?.length ? spec.require_rules.map((r) => <code key={r}>{r}</code>) : "无"}</dd>
        <dt>可用工具</dt>
        <dd>{spec.tools_allowlist ? spec.tools_allowlist.map((t) => <code key={t}>{t}</code>) : "全部工具"}</dd>
        {spec.routines.length > 0 && (
          <>
            <dt>例行任务</dt>
            <dd>{spec.routines.map((r) => `${r.name}（${r.cron_expr ?? `每 ${r.interval_minutes} 分钟`}）`).join("，")}</dd>
          </>
        )}
        {spec.skills.length > 0 && (
          <>
            <dt>自带技能</dt>
            <dd>{spec.skills.map((s) => <code key={s.name}>{s.name}</code>)}</dd>
          </>
        )}
      </dl>
      {raw && <pre>{json}</pre>}
      <div className="detail__acts">
        <button type="button" className="button" onClick={() => downloadText(`${entry.id}.json`, json, "application/json")}>
          下载 {entry.id}.json
        </button>
        <button type="button" className="link plain" onClick={() => setRaw((v) => !v)}>
          {raw ? "收起 JSON" : "查看 JSON"}
        </button>
        <a className="link" href={`${HUB_BLOB_BASE}/${entry.path}`}>在 GitHub 上查看</a>
      </div>
    </div>
  );
}

function SkillDetail({ entry }: { entry: CatalogSkillEntry }) {
  const [md, setMd] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetchSkillMarkdown(entry.name, entry.path).then((text) => {
      if (!cancelled) setMd(text);
    });
    return () => {
      cancelled = true;
    };
  }, [entry.name, entry.path]);
  return (
    <div className="detail" id={`skill-${entry.name}`}>
      <pre>{md ?? "正在读取…"}</pre>
      <div className="detail__acts">
        <button type="button" className="button" disabled={!md} onClick={() => md && downloadText(`${entry.name}.md`, md, "text/markdown")}>
          下载 {entry.name}.md
        </button>
        <a className="link" href={`${HUB_BLOB_BASE}/${entry.path}`}>在 GitHub 上查看</a>
      </div>
    </div>
  );
}

function McpDetail({ entry }: { entry: CatalogMcpEntry }) {
  const [spec, setSpec] = useState<McpSpecPackage | null>(null);
  const [raw, setRaw] = useState(false);
  useEffect(() => {
    let cancelled = false;
    fetchMcpSpec(entry.slug, entry.path).then((item) => {
      if (!cancelled) setSpec(item);
    });
    return () => {
      cancelled = true;
    };
  }, [entry.slug, entry.path]);
  const json = spec ? JSON.stringify(spec, null, 2) : null;
  return (
    <div className="detail" id={`mcp-${entry.slug}`}>
      <p className="detail__text">{spec?.description ?? entry.description}</p>
      <dl>
        <dt>协议类型</dt>
        <dd><code>{MCP_KIND_LABEL[entry.kind] ?? entry.kind}</code></dd>
        <dt>默认端点</dt>
        <dd><code>{spec?.endpoint_url ?? entry.endpoint_url}</code></dd>
        <dt>认证方式</dt>
        <dd><code>{entry.auth_type === "oauth" ? "OAuth 2.0 授权码" : "AES-256-GCM 个人令牌托管"}</code></dd>
        {spec?.token_hint && (
          <>
            <dt>接入提示</dt>
            <dd>{spec.token_hint}</dd>
          </>
        )}
      </dl>
      {raw && json && <pre>{json}</pre>}
      <div className="detail__acts">
        <button
          type="button"
          className="button"
          disabled={!json}
          onClick={() => json && downloadText(`${entry.slug}.json`, json, "application/json")}
        >
          下载 {entry.slug}.json
        </button>
        <button type="button" className="link plain" disabled={!json} onClick={() => setRaw((v) => !v)}>
          {raw ? "收起 JSON" : "查看 JSON"}
        </button>
        <a className="link" href={`${HUB_BLOB_BASE}/${entry.path}`}>在 GitHub 上查看</a>
      </div>
    </div>
  );
}

export function Hub({ hub }: { hub: HubState }) {
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (key: string) => setOpen((o) => (o === key ? null : key));

  const usedBy: Record<string, string> = {};
  hub.catalog.bots.forEach((b) => hub.specs[b.id]?.skills.forEach((s) => (usedBy[s.name] = b.name)));
  const mcpEntries = hub.catalog.mcp ?? [];

  return (
    <section className="hub wrap grid" id="hub" aria-labelledby="hub-title">
      <div className="hub__col">
        <h2 id="hub-title" data-reveal>岗位、技能与 MCP 集市</h2>
        <p className="hub__lead" data-reveal style={d(80)}>
          每个岗位是一份可审阅的 JSON，每项技能是一页 Markdown，每款外部系统连接是一份声明式 MCP 清单。点开任意一行读原文、下载或直接由控制面同步，同事当天上岗。
        </p>

        <p className="hub__group" data-reveal>岗位</p>
        <div role="list">
          {hub.catalog.bots.map((b, i) => {
            const key = `bot:${b.id}`;
            const isOpen = open === key;
            return (
              <div role="listitem" key={b.id}>
                <button
                  type="button"
                  className="item"
                  aria-expanded={isOpen}
                  aria-controls={`bot-${b.id}`}
                  onClick={() => toggle(key)}
                  data-reveal
                  style={d(i * 50)}
                >
                  <i />
                  <b>{b.name}</b>
                  <span className="val">{botSummary(b, hub.specs[b.id])}</span>
                  <span className="desc">{b.description}</span>
                </button>
                {isOpen && <BotDetail entry={b} hub={hub} />}
              </div>
            );
          })}
        </div>

        <p className="hub__group" data-reveal>技能</p>
        <div role="list">
          {hub.catalog.skills.map((s, i) => {
            const key = `skill:${s.name}`;
            const isOpen = open === key;
            return (
              <div role="listitem" key={s.name}>
                <button
                  type="button"
                  className="item"
                  aria-expanded={isOpen}
                  aria-controls={`skill-${s.name}`}
                  onClick={() => toggle(key)}
                  data-reveal
                  style={d(i * 50)}
                >
                  <i className="skill" />
                  <b>{s.name}</b>
                  <span className="val">{usedBy[s.name] ?? "通用"}</span>
                  <span className="desc">{SKILL_SHORT[s.name] ?? s.description}</span>
                </button>
                {isOpen && <SkillDetail entry={s} />}
              </div>
            );
          })}
        </div>

        {mcpEntries.length > 0 && (
          <>
            <p className="hub__group" data-reveal>MCP 与外部连接</p>
            <div role="list">
              {mcpEntries.map((m, i) => {
                const key = `mcp:${m.slug}`;
                const isOpen = open === key;
                return (
                  <div role="listitem" key={m.slug}>
                    <button
                      type="button"
                      className="item"
                      aria-expanded={isOpen}
                      aria-controls={`mcp-${m.slug}`}
                      onClick={() => toggle(key)}
                      data-reveal
                      style={d(i * 50)}
                    >
                      <i className="mcp" />
                      <b>{m.title}</b>
                      <span className="val">{m.auth_type === "oauth" ? "OAuth" : m.kind}</span>
                      <span className="desc">{m.description}</span>
                    </button>
                    {isOpen && <McpDetail entry={m} />}
                  </div>
                );
              })}
            </div>
          </>
        )}

        <p className="hub__state">
          {hub.live ? "已同步 vbot-hub 最新目录。" : "显示的是内置快照，正在从 vbot-hub 同步。"}{" "}
          <a className="link" href="https://github.com/curu-labs/vbot-hub">在 GitHub 上浏览 vbot-hub</a>
        </p>
      </div>
      <figure className="hub__pic" data-reveal style={d(120)}>
        <div className="frame">
          <img src="/media/card-sorter.jpg" alt="一台老式打孔卡分拣机，卡片被分进一排格子" width={1920} height={1453} loading="lazy" />
        </div>
        <figcaption>打孔卡分拣机按孔位把卡片分进不同的格子。</figcaption>
      </figure>
    </section>
  );
}
