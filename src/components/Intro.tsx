import { Arrow, ORG } from "./Shell";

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

export function About() {
  return (
    <article className="wrap editorial about">
      <p className="kicker">关于我们</p>
      <h1>我们是 Curu Labs。</h1>
      <p className="lede">我们是一间独立的 AI 工程实验室，研究人和 AI 怎样一起做软件。</p>
      <div className="prose">
        <h2>我们在研究什么</h2>
        <p>让 AI 帮忙修一个错误，它可能只需要几分钟就写好补丁。但接下来，它能改哪个目录？谁来检查测试结果？当你终于有空看它的改动时，工作区已经休眠了怎么办？</p>
        <p>这些问题决定了我们怎么做工具。我们用 VBot 整理任务和审批，用 VCoder Cloud 在独立工作树里处理代码，再把岗位和操作步骤写成可以逐行检查的文件，放进 VBot Hub。</p>
        <p><a href="/demo/">体验一次代码推送审批 <Arrow /></a></p>
        <h2 id="illustration">用一张卡片记住一道工序</h2>
        <p>我们把一台提花机和一台电脑画在了一起。织工把纹样记在一串打孔卡上，换一组卡片，同一台织机就能织出另一种花样。</p>
        <figure className="loom">
          <img src="/media/curu-loom.webp" srcSet="/media/curu-loom-800.webp 800w, /media/curu-loom.webp 1478w"
            sizes="(max-width: 760px) 82vw, 640px" alt="一台用打孔卡编织橙色星纹的织机电脑" width={1478} height={1064} loading="lazy" />
        </figure>
        <p>我们也想让工程经验这样流传。比如，评审代码时该检查哪些地方，哪一步要停下来问人。把这些经验写成一份<a href="/hub/">岗位模板</a>，别人就能读懂它、修改它，再用在自己的项目里。</p>
      </div>
      <figure className="film">
        <video controls muted playsInline preload="none" width={854} height={480} src="/media/loom-film.webm" poster="/media/loom-film-poster.jpg" aria-label="一串打孔卡带动雅卡尔提花机运转" />
        <figcaption>运转中的雅卡尔提花机 · Bastenbas，CC BY-SA 4.0</figcaption>
      </figure>
      <div className="prose">
        <h2>和我们一起做</h2>
        <p>你可以在 <a href={ORG}>GitHub</a> 看源码和设计记录。各项目的许可不同，使用与分发前请查看对应仓库的 LICENSE。</p>
        <p>如果你想贡献一套岗位模板，欢迎到 <a href={ORG + "/vbot-hub"}>VBot Hub</a> 提交修改。有关实验室或网站的建议，可以在 <a href={ORG + "/curu-labs.github.io/issues"}>网站 Issues</a> 留言。这里是公开的，请勿粘贴密钥或私人数据。</p>
        <details className="credits" id="credits" open>
          <summary>图片与影像署名</summary>
          <p>本页的织机电脑为 Curu Labs 使用 AI 生成的概念插图。站点收录的历史图片与影像来自 Wikimedia Commons。</p>
          <ul>
            {CREDITS.map(c => <li key={c.page}><a href={c.page}>{c.title}</a> · {c.author} · <a href={c.licenceUrl}>{c.licence}</a></li>)}
          </ul>
        </details>
      </div>
    </article>
  );
}
