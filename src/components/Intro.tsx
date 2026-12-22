import { useLanguage } from "../i18n";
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
  const { t, href } = useLanguage();
  return (
    <article className="wrap editorial about">
      <p className="kicker">{t("关于我们", "About us")}</p>
      <h1>Curu Labs</h1>
      <p className="lede">{t("Curu Labs 是一间独立的工程实验室。", "Curu Labs is an independent engineering lab.")}</p>
      <p className="lede">{t("我们关心人如何使用工具，以及工具如何改变人的工作方式。AI 是我们目前最感兴趣的方向。", "We study how people use tools and how those tools change the way we work. Right now, we’re especially interested in AI.")}</p>
      <div className="prose">
        <h2 id="illustration">{t("人与工具", "People and tools")}</h2>
        <p>{t("我们喜欢雅卡尔提花机上的那串打孔卡。", "One thing we love about the Jacquard loom is its long chain of punched cards.")}</p>
        <p>{t("两百多年前，人们就已经可以把织物的纹样记录在卡片上。换一串卡，同一台织机便能织出另一种花样。", "More than two centuries ago, weavers could record a pattern on those cards. Swap in a different set and the same loom could weave a different design.")}</p>
        <figure className="loom">
          <img src="/media/curu-loom.webp" srcSet="/media/curu-loom-800.webp 800w, /media/curu-loom.webp 1478w"
            sizes="(max-width: 760px) 82vw, 640px" alt={t("一台用打孔卡编织橙色星纹的织机电脑", "A loom computer weaving orange stars from a punched card pattern")} width={1478} height={1064} loading="lazy" />
        </figure>
        <p>{t("制造织机的人，并不需要事先知道，日后使用它的人想织出什么。", "The person who built the loom didn’t have to know what someone might one day want to weave on it.")}</p>
        <p>{t("我们觉得，这是工具很迷人的地方。", "That’s part of what fascinates us about tools.")}</p>
      </div>
      <figure className="film">
        <video controls muted playsInline preload="none" width={854} height={480} src="/media/loom-film.webm" poster="/media/loom-film-poster.jpg" aria-label={t("一串打孔卡带动雅卡尔提花机运转", "Punched cards controlling a Jacquard loom")} />
        <figcaption>{t("运转中的雅卡尔提花机 · Bastenbas，CC BY-SA 4.0", "A Jacquard loom in operation · Bastenbas, CC BY-SA 4.0")}</figcaption>
      </figure>
      <div className="prose">
        <h2>{t("当工具开始做判断", "When tools start making decisions")}</h2>
        <p>{t("过去，使用计算机往往意味着告诉它具体该怎么做。今天，我们可以直接向它描述自己想要的结果。", "Using a computer used to mean spelling out each step. Today we can often just describe the result we want.")}</p>
        <p>{t("这给我们带来了一些新的问题。", "That raises a few questions.")}</p>
        <p>{t("比如，你请 AI 帮忙留意一个项目的进展，有重要变化时告诉你。", "Say you ask an AI to keep an eye on a project and let you know if anything important changes.")}</p>
        <p>{t("什么样的变化算重要？哪些事情可以等到明天？如果情况和预想的不一样，它应该自己换一种办法，还是停下来问你？", "What counts as important? What can wait until tomorrow? If things don’t go as planned, should it try another approach or stop and ask you?")}</p>
        <p>{t("人与人共事久了，往往会逐渐形成这样的默契。我们想知道，人与 AI 之间能否也建立起类似的关系。", "Colleagues who work together for a long time often develop an unspoken understanding about these things. Could we find that same rhythm with AI?")}</p>

        <h2>{t("我们关心的问题", "Questions we’re exploring")}</h2>
        <p>{t("当我们把越来越多的工作交给 AI，人的角色也在发生变化。", "As we hand more of our work over to AI, our own roles change too.")}</p>
        <p>{t("我们对其中几个问题尤其感兴趣。", "A few questions keep coming up in our work.")}</p>
        <ul>
          <li>{t("人如何向 AI 传达自己的意图、经验和偏好？", "How can we share our intentions, experience, and preferences with AI?")}</li>
          <li>{t("AI 应该在多大程度上独立行动？", "How much should AI do on its own?")}</li>
          <li>{t("当 AI 替人做出判断时，人如何理解和修正这些判断？", "When AI makes a decision on our behalf, how can we understand it and correct it?")}</li>
          <li>{t("长期与 AI 共事，会怎样影响人的能力和习惯？", "How does working with AI over time affect our skills and habits?")}</li>
        </ul>
        <p>{t("其中一些是工程问题，另一些可能需要更长时间的观察。", "Some of these are engineering questions. Others may take years of observation to answer.")}</p>

        <h2>{t("我们如何工作", "How we work")}</h2>
        <p>{t("我们习惯从日常工作中寻找问题，然后动手做一些软件，看看自己的想法是否成立。", "We start with questions that come up in our daily work, then build software to see whether our ideas hold up.")}</p>
        <p>
          {t("目前，我们的实验主要集中在软件开发和日常办公两个领域。", "Our experiments focus on software development and everyday office work. ")}
          <a href={href("/vbot/")}>VBot</a> {t("和", "and")} <a href={href("/vcoder-cloud/")}>VCoder Cloud</a> {t("是其中的两个项目。", "are two of those projects.")}
        </p>
        <p>{t("我们也会把设计过程中的取舍、遇到的困难，以及改变主意的原因写成工程手记。", "In our engineering notes, we write about the trade-offs we make, where we get stuck, and what makes us change our minds.")}</p>
        <p>{t("这些记录和软件本身一样，都是实验室工作的一部分。", "Those notes are as much a part of the lab’s work as the software itself.")}</p>

        <h2>{t("保持开放", "Sharing our work")}</h2>
        <p>
          {t("你可以在", "You can find our projects and design documents on")} <a href={ORG}>GitHub</a>
          {t(" 上找到我们的项目和设计记录，也可以在", " and catch up on our latest work in our ")}
          <a href={href("/#notes")}>{t("工程手记", "engineering notes")}</a>{t("里了解我们最近在做什么。", ".")}
        </p>
        <p>{t("如果你也对这些问题感兴趣，欢迎和我们交流。", "If you’re thinking about these questions too, we’d love to hear from you.")}</p>
        <details className="credits" id="credits" open>
          <summary>{t("图片与视频来源", "Image and video credits")}</summary>
          <p>{t("织机电脑插图由 Curu Labs 使用 AI 生成。历史照片和视频来自 Wikimedia Commons。", "Curu Labs created the loom computer illustration with AI. Historical photos and video are from Wikimedia Commons.")}</p>
          <ul>
            {CREDITS.map(c => <li key={c.page}><a href={c.page}>{c.title}</a> · {c.author} · <a href={c.licenceUrl}>{c.licence}</a></li>)}
          </ul>
        </details>
      </div>
    </article>
  );
}
