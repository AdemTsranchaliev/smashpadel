import { useState } from "react";
import { Link } from "react-router-dom";
import { getPost } from "../data";

const tabs = [
  { label: "Корт", index: "01" },
  { label: "Сервис", index: "02" },
  { label: "Точки", index: "03" },
  { label: "Стени", index: "04" },
];

const points = ["0", "15", "30", "40", "Гейм"];

export default function Play() {
  const post = getPost("kak-se-igrae-padel");
  const intro = post.blocks.find((block) => block.type === "p");
  const sections = [];
  post.blocks.forEach((block) => {
    if (block.type === "h") sections.push({ title: block.text, blocks: [] });
    else if (sections.length && block.type !== "p") sections[sections.length - 1].blocks.push(block);
    else if (sections.length && block !== intro) sections[sections.length - 1].blocks.push(block);
  });
  const [index, setIndex] = useState(0);
  const section = sections[index] ?? sections[0];

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Как се играе</p>
          <h1>Падел за първи път</h1>
          <p className="lede">{intro?.text}</p>
        </div>
      </header>
      <section>
        <div className="wrap" style={{ display: "grid", gap: 16 }}>
          <div className="match-board">
            <div className="mode-list" role="tablist" aria-label="Основи на падела">
              {tabs.map((tab, tabIndex) => (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={index === tabIndex}
                  className={index === tabIndex ? "mode on" : "mode"}
                  onClick={() => setIndex(tabIndex)}
                >
                  <span>{tab.index}</span>
                  {tab.label}
                </button>
              ))}
            </div>
            <article className="mode-stage play-stage">
              {index === 2 && (
                <div className="scorebug" aria-hidden="true">
                  {points.map((point) => (
                    <span key={point} className="on">{point}</span>
                  ))}
                </div>
              )}
              <h3>{section?.title}</h3>
              {section?.blocks.map((block, blockIndex) => {
                if (block.type === "ul") {
                  return (
                    <ul key={blockIndex}>
                      {block.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  );
                }
                return <p key={blockIndex}>{block.text}</p>;
              })}
              <div className="hero-actions">
                <Link className="btn btn-lime" to="/zapazi">Запази корт</Link>
                <Link className="btn btn-line" to="/treniori">Час с треньор</Link>
              </div>
            </article>
          </div>
          <div className="rate-grid">
            <article className="rate">
              <b>20×10</b>
              <strong>Корт</strong>
              <span>метра, ограден със стени</span>
            </article>
            <article className="rate on">
              <b>2×2</b>
              <strong>Двойки</strong>
              <span>двама срещу двама</span>
            </article>
            <article className="rate">
              <b>2/3</b>
              <strong>Мач</strong>
              <span>обикновено до 2 от 3 сета</span>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
