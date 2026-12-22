import { getNotes } from "../data/notes";
import { useLanguage } from "../i18n";
import { Arrow } from "./Shell";

export function Notes() {
  const { lang, t, href } = useLanguage();
  const notes = getNotes(lang);
  return (
    <section id="notes" className="wrap" aria-labelledby="notes-title">
      <div className="section-head">
        <h2 id="notes-title">{t("工程手记", "Engineering notes")}</h2>
        <a href={href("/feed.xml")}>{t("订阅 RSS", "RSS feed")} <Arrow direction="upRight" /></a>
      </div>
      {notes.map(note => (
        <a className="note-row" href={href("/notes/" + note.slug + "/")} key={note.slug}>
          <time dateTime={note.date}>{note.date.replaceAll("-", ".")}</time>
          <div><h3>{note.title}</h3><p>{note.summary}</p></div>
          <span>{note.project}</span>
          <Arrow />
        </a>
      ))}
    </section>
  );
}

export function Note({ note }: { note: ReturnType<typeof getNotes>[number] }) {
  const { lang, t, href } = useLanguage();
  const notes = getNotes(lang);
  const index = notes.findIndex(entry => entry.slug === note.slug);
  const next = notes[(index + 1) % notes.length];
  return (
    <article className="wrap editorial">
      <a className="back" href={href("/#notes")}><Arrow direction="left" /> {t("工程手记", "Engineering notes")}</a>
      <h1>{note.title}</h1>
      <p className="byline">{note.project} <span aria-hidden="true">/</span> {t("代码合入于", "Merged on")} <time dateTime={note.date}>{note.date}</time></p>
      <div className="prose">
        {note.sections.map(section => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map(text => <p key={text}>{text}</p>)}
        </section>)}
        <h2>{t("代码与讨论", "Code and discussion")}</h2>
        <ul>{note.links.map(link => <li key={link.url}><a href={link.url}>{link.label} <Arrow direction="upRight" /></a></li>)}</ul>
      </div>
      <a href={href("/notes/" + next.slug + "/")} className="read-next">{t("下一篇", "Next")} · {next.title}<Arrow /></a>
    </article>
  );
}
