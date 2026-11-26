import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { club, posts } from "../data";

const filters = ["Всички", "Календар", "Турнир", "Клубът", "Научи"];

export default function News() {
  const [filter, setFilter] = useState("Всички");
  const visible = useMemo(
    () => (filter === "Всички" ? posts : posts.filter((post) => post.category === filter)),
    [filter]
  );
  const lead = filter === "Всички" ? visible[0] : null;
  const list = lead ? visible.slice(1) : visible;

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Новини и събития</p>
          <h1>Календар, турнири, клубът</h1>
          <p className="lede">
            Американа и Мексикана, тренировки и месечни турнири. Напомнянията излизат във Facebook и Instagram преди всяко събитие.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap news-page">
          <div className="filters" role="tablist" aria-label="Тип новини">
            {filters.map((item) => {
              const count = item === "Всички" ? posts.length : posts.filter((post) => post.category === item).length;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={filter === item}
                  className={filter === item ? "filter on" : "filter"}
                  onClick={() => setFilter(item)}
                >
                  {item}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>

          {lead && (
            <Link to={`/novini/${lead.slug}`} className="news-feature">
              <img src={lead.image} alt="" />
              <div>
                <p className="kicker">{lead.category} · {lead.dateLabel}</p>
                <h2>{lead.title}</h2>
                <p>{lead.excerpt}</p>
                <span className="btn btn-lime">Прочети</span>
              </div>
            </Link>
          )}

          <div className="story-grid">
            {list.map((post) => (
              <Link key={post.slug} to={`/novini/${post.slug}`} className="story">
                <img src={post.image} alt="" />
                <div>
                  <p className="meta">{post.category} · {post.dateLabel}</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          <article className="pass">
            <div>
              <span>Преди събитие</span>
              <strong>Следете</strong>
            </div>
            <p>
              Датите и записванията се обновяват във{" "}
              <a href={club.facebook} target="_blank" rel="noreferrer">Facebook</a>
              {" "}и{" "}
              <a href={club.instagram} target="_blank" rel="noreferrer">Instagram</a>.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
