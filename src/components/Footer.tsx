const CREDITS = [
  {
    title: "A Jacquard loom showing information punchcards, National Museum of Scotland",
    page: "https://commons.wikimedia.org/w/index.php?curid=79746138",
    author: "Stephencdickson",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Punched card",
    page: "https://commons.wikimedia.org/w/index.php?curid=1406914",
    author: "Mutatis mutandis",
    licence: "CC BY 2.5",
    licenceUrl: "https://creativecommons.org/licenses/by/2.5/",
  },
  {
    title: "Punch card sorter",
    page: "https://commons.wikimedia.org/w/index.php?curid=1962628",
    author: "waelder",
    licence: "CC BY 2.5",
    licenceUrl: "https://creativecommons.org/licenses/by/2.5/",
  },
  {
    title: "Magnetic-core memory, 18x24 bits",
    page: "https://commons.wikimedia.org/w/index.php?curid=39746473",
    author: "Bubba73 (Jud McCranie)",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Métier à tisser Jacquard 01",
    page: "https://commons.wikimedia.org/wiki/File:M%C3%A9tier_%C3%A0_tisser_Jacquard_01.webm",
    author: "Bastenbas",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
];

export function Footer() {
  return (
    <footer className="foot wrap">
      <p className="credits">
        图片与影像：
        {CREDITS.map((c, i) => (
          <span key={c.page}>
            <a href={c.page}>“{c.title}”</a>，{c.author}，<a href={c.licenceUrl}>{c.licence}</a>
            {i < CREDITS.length - 1 ? "；" : "。"}
          </span>
        ))}
        均来自 Wikimedia Commons。
      </p>
      <div className="foot__line">
        <span>Curu Labs，开源 AI 工程实验室</span>
        <nav aria-label="仓库">
          <a className="link" href="https://github.com/curu-labs">GitHub</a>
          <a className="link" href="https://github.com/curu-labs/vbot-app">vbot-app</a>
          <a className="link" href="https://github.com/curu-labs/vbot-controld">vbot-controld</a>
          <a className="link" href="https://github.com/curu-labs/vcoder-cloud">vcoder-cloud</a>
          <a className="link" href="https://github.com/curu-labs/agent-core">agent-core</a>
          <a className="link" href="https://github.com/curu-labs/vbot-hub">vbot-hub</a>
          <a className="link" href="https://github.com/curu-labs/vbot-deploy">vbot-deploy</a>
        </nav>
        <span>本站代码采用 <a href="https://github.com/curu-labs/curu-labs.github.io/blob/main/LICENSE">MIT 许可</a></span>
      </div>
    </footer>
  );
}
