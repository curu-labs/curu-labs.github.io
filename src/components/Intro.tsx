import type { CSSProperties } from "react";

const n = (i: number) => ({ "--n": i }) as CSSProperties;

export function Intro() {
  return (
    <section id="about" className="intro wrap" aria-label="名字的由来">
      <p className="statement" data-reveal>
        Curu 在昆雅语里<span>意为「技艺」。</span>
        <span>提花机<img className="thumb" style={n(0)} src="/media/loom-punchcards.jpg" alt="提花机上的打孔卡链" width={120} height={80} /></span>
        靠<span>打孔卡<img className="thumb" style={n(1)} src="/media/punched-card.jpg" alt="一张打孔卡" width={120} height={80} /></span>
        <span>记住花样。</span><span>我们把工程经验</span>写成<span>岗位与技能，</span><span>交给 AI 同事。</span>
      </p>
      <figure className="film" data-reveal>
        <div className="film__frame">
          <video
            src="/media/loom-film.webm"
            poster="/media/loom-film-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            width={854}
            height={480}
            aria-label="运转中的雅卡尔提花机"
          />
        </div>
        <figcaption>运转中的雅卡尔提花机，塞纳-马恩省博物馆。一串打孔卡决定每一行经线的起落。</figcaption>
      </figure>
    </section>
  );
}
