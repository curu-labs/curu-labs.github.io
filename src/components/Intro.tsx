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
      <h1>Curu Labs</h1>
      <p className="lede">我们是一间独立的工程实验室。做 VBot 和 VCoder Cloud 时，我们常常琢磨，什么时候值得打断一个正在写代码的人？</p>
      <div className="prose">
        <h2>少发一条消息</h2>
        <p>VBot 里有个岗位叫「巡检值班员」。每个工作日早上九点，它会去看最近的构建和测试结果。</p>
        <p>假如它每天都来报一声「一切正常」，你大概很快就会把通知关掉。哪天构建真出了问题，你也收不到提醒了。</p>
        <p>于是我们把<a href={ORG + "/vbot-hub/blob/main/bots/oncall-sentinel.json"}>巡检规则</a>定得很简单。只有发现新异常才发消息，写清楚哪里出了错、可能影响哪些文件。</p>
        <h2>审批可以晚点回</h2>
        <p>补丁发到收件箱时，你可能还在开会。等你有空看，云端工作区已经休眠了。</p>
        <p>我们把审批请求存进数据库，把改动留在工作区的磁盘上。这样一来，即使等回复的进程已经退出，VCoder Cloud 也能在工作区醒来后<a href="/notes/resume-after-approval/">接着处理这次提交</a>。</p>
        <p><a href="/demo/">看看收件箱里的审批请求 <Arrow /></a></p>
        <h2 id="illustration">织机上的打孔卡</h2>
        <p>我们喜欢雅卡尔提花机上的那串打孔卡。布上的纹样就记在上面。换一串卡，同一台机器便能织出另一种花样。</p>
        <figure className="loom">
          <img src="/media/curu-loom.webp" srcSet="/media/curu-loom-800.webp 800w, /media/curu-loom.webp 1478w"
            sizes="(max-width: 760px) 82vw, 640px" alt="一台用打孔卡编织橙色星纹的织机电脑" width={1478} height={1064} loading="lazy" />
        </figure>
        <p>VBot 的<a href="/hub/">岗位模板</a>也有点像这串卡。巡检值班员几点上班、查哪些日志、什么情况才发消息，都写在同一份文件里。你可以下载一份，改成自己团队的值班表。</p>
      </div>
      <figure className="film">
        <video controls muted playsInline preload="none" width={854} height={480} src="/media/loom-film.webm" poster="/media/loom-film-poster.jpg" aria-label="一串打孔卡带动雅卡尔提花机运转" />
        <figcaption>运转中的雅卡尔提花机 · Bastenbas，CC BY-SA 4.0</figcaption>
      </figure>
      <div className="prose">
        <h2>源码和反馈</h2>
        <p>项目源码和设计记录都在 <a href={ORG}>GitHub</a>。各项目的许可不同，使用或分发前请查看对应仓库的 LICENSE。</p>
        <p>想分享自己的岗位模板，欢迎向 <a href={ORG + "/vbot-hub"}>VBot Hub</a> 提交 PR。发现本站有错漏，请在 <a href={ORG + "/curu-labs.github.io/issues"}>GitHub Issues</a> 留言。留言公开可见，请勿附上密钥或私人数据。</p>
        <details className="credits" id="credits" open>
          <summary>图片与视频来源</summary>
          <p>织机电脑插图由 Curu Labs 使用 AI 生成。历史照片和视频来自 Wikimedia Commons。</p>
          <ul>
            {CREDITS.map(c => <li key={c.page}><a href={c.page}>{c.title}</a> · {c.author} · <a href={c.licenceUrl}>{c.licence}</a></li>)}
          </ul>
        </details>
      </div>
    </article>
  );
}
