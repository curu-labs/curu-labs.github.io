import type { CSSProperties } from "react";

const n = (i: number) => ({ "--n": i }) as CSSProperties;

export function Intro() {
  return (
    <section className="intro wrap" aria-label="名字的由来">
      <p className="statement" data-reveal>
        Curu 在昆雅语里意为「技艺」。提花机
        <img className="thumb" style={n(0)} src="/media/loom-punchcards.jpg" alt="提花机上的打孔卡链" width={120} height={80} />
        靠打孔卡
        <img className="thumb" style={n(1)} src="/media/punched-card.jpg" alt="一张打孔卡" width={120} height={80} />
        记住花样；我们把工程经验写成岗位与技能，交给会记事的
        <img className="thumb thumb--sq" style={n(2)} src="/media/core-memory.jpg" alt="磁芯存储器" width={80} height={80} />
        {" "}AI 同事。
      </p>
      <figure className="film">
        <div className="film__frame shutter" data-reveal>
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
