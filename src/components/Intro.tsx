import { ORG } from "./Shell";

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
      <p className="lede">Curu Labs 是一间独立的工程实验室。</p>
      <p className="lede">我们关心人如何使用工具，以及工具如何改变人的工作方式。AI 是我们目前最感兴趣的方向。</p>
      <div className="prose">
        <h2 id="illustration">人与工具</h2>
        <p>我们喜欢雅卡尔提花机上的那串打孔卡。</p>
        <p>两百多年前，人们就已经可以把织物的纹样记录在卡片上。换一串卡，同一台织机便能织出另一种花样。</p>
        <figure className="loom">
          <img src="/media/curu-loom.webp" srcSet="/media/curu-loom-800.webp 800w, /media/curu-loom.webp 1478w"
            sizes="(max-width: 760px) 82vw, 640px" alt="一台用打孔卡编织橙色星纹的织机电脑" width={1478} height={1064} loading="lazy" />
        </figure>
        <p>制造织机的人，并不需要事先知道，日后使用它的人想织出什么。</p>
        <p>我们觉得，这是工具很迷人的地方。</p>
      </div>
      <figure className="film">
        <video controls muted playsInline preload="none" width={854} height={480} src="/media/loom-film.webm" poster="/media/loom-film-poster.jpg" aria-label="一串打孔卡带动雅卡尔提花机运转" />
        <figcaption>运转中的雅卡尔提花机 · Bastenbas，CC BY-SA 4.0</figcaption>
      </figure>
      <div className="prose">
        <h2>当工具开始做判断</h2>
        <p>过去，使用计算机往往意味着告诉它具体该怎么做。今天，我们可以直接向它描述自己想要的结果。</p>
        <p>这给我们带来了一些新的问题。</p>
        <p>比如，你请 AI 帮忙留意一个项目的进展，有重要变化时告诉你。</p>
        <p>什么样的变化算重要？哪些事情可以等到明天？如果情况和预想的不一样，它应该自己换一种办法，还是停下来问你？</p>
        <p>人与人共事久了，往往会逐渐形成这样的默契。我们想知道，人与 AI 之间能否也建立起类似的关系。</p>

        <h2>我们关心的问题</h2>
        <p>当我们把越来越多的工作交给 AI，人的角色也在发生变化。</p>
        <p>我们对其中几个问题尤其感兴趣。</p>
        <ul>
          <li>人如何向 AI 传达自己的意图、经验和偏好？</li>
          <li>AI 应该在多大程度上独立行动？</li>
          <li>当 AI 替人做出判断时，人如何理解和修正这些判断？</li>
          <li>长期与 AI 共事，会怎样影响人的能力和习惯？</li>
        </ul>
        <p>其中一些是工程问题，另一些可能需要更长时间的观察。</p>

        <h2>我们如何工作</h2>
        <p>我们习惯从日常工作中寻找问题，然后动手做一些软件，看看自己的想法是否成立。</p>
        <p>目前，我们的实验主要集中在软件开发和日常办公两个领域。<a href="/vbot/">VBot</a> 和 <a href="/vcoder-cloud/">VCoder Cloud</a> 是其中的两个项目。</p>
        <p>我们也会把设计过程中的取舍、遇到的困难，以及改变主意的原因写成工程手记。</p>
        <p>这些记录和软件本身一样，都是实验室工作的一部分。</p>

        <h2>保持开放</h2>
        <p>你可以在 <a href={ORG}>GitHub</a> 上找到我们的项目和设计记录，也可以在<a href="/#notes">工程手记</a>里了解我们最近在做什么。</p>
        <p>如果你也对这些问题感兴趣，欢迎和我们交流。</p>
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
