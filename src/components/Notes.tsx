import { notes } from "../data/notes";
import { Arrow } from "./Shell";

export function Notes() {
  return (
    <section id="notes" className="wrap" aria-labelledby="notes-title">
      <div className="section-head">
        <h2 id="notes-title">工程手记</h2>
        <a href="/feed.xml">订阅 RSS <Arrow direction="upRight" /></a>
      </div>
      {notes.map(note => (
        <a className="note-row" href={"/notes/" + note.slug + "/"} key={note.slug}>
          <time dateTime={note.date}>{note.date.replaceAll("-", ".")}</time>
          <div><h3>{note.title}</h3><p>{note.summary}</p></div>
          <span>{note.project}</span>
          <Arrow />
        </a>
      ))}
    </section>
  );
}

export function Note({ note }: { note: typeof notes[number] }) {
  const next = notes[(notes.indexOf(note) + 1) % notes.length];
  return (
    <article className="wrap editorial">
      <a className="back" href="/#notes"><Arrow direction="left" /> 工程手记</a>
      <h1>{note.title}</h1>
      <p className="byline">{note.project} <span aria-hidden="true">/</span> 代码合入于 <time dateTime={note.date}>{note.date}</time></p>
      <div className="prose">
        {note.sections.map(section => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map(text => <p key={text}>{text}</p>)}
        </section>)}
        <h2>代码与讨论</h2>
        <ul>{note.links.map(link => <li key={link.url}><a href={link.url}>{link.label} <Arrow direction="upRight" /></a></li>)}</ul>
      </div>
      <a href={"/notes/" + next.slug + "/"} className="read-next">下一篇 · {next.title}<Arrow /></a>
    </article>
  );
}
