import { useState } from "react";
import { club } from "../data";

export default function Advertising() {
  const [sent, setSent] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `Фирма: ${data.get("company")}`,
      `Име: ${data.get("name")}`,
      `Телефон: ${data.get("phone")}`,
      `Имейл: ${data.get("email")}`,
      "",
      data.get("message"),
    ].join("\n");
    setSent(body);
  }

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Реклама</p>
          <h1>Брандът ви в залата и онлайн</h1>
          <p className="lede">
            Smash Padel събира активна, спортна аудитория – в залата и в каналите на клуба.
          </p>
        </div>
      </header>
      <section>
        <div className="wrap split">
          <div>
            <div className="grid-3" style={{ gridTemplateColumns: "1fr", marginBottom: 16 }}>
              <article className="card">
                <h3>В залата</h3>
                <p>2 рекламни пана 2×2 м на видими стени и постери с различни размери.</p>
              </article>
              <article className="card">
                <h3>Дигитално</h3>
                <p>2 публикации месечно в Instagram, страница за партньора в сайта и рекламен банер на началната страница.</p>
              </article>
              <article className="card">
                <h3>Още</h3>
                <p>Именуване на корт, турнир с ваше спонсорство и брандиране на събития.</p>
              </article>
            </div>
            <div className="note">
              Над 4000 продадени игрални часа месечно. Лоялна аудитория от млади професионалисти, предприемачи и хора, които спортуват.
            </div>
          </div>
          <form className="card form" onSubmit={onSubmit}>
            <h3>Станете партньор</h3>
            <label>Фирма<input name="company" required /></label>
            <label>Име<input name="name" required /></label>
            <label>Имейл<input name="email" type="email" required /></label>
            <label>Телефон<input name="phone" required /></label>
            <label>Как искате да присъствате?<textarea name="message" rows={5} required /></label>
            <button className="btn btn-lime" type="submit">Запази запитването тук</button>
            {sent && (
              <>
                <p style={{ whiteSpace: "pre-wrap" }}>{sent}</p>
                <p>
                  Запитването е на тази страница и не се изпраща. За да стигне до клуба, пиши на{" "}
                  <a href={`mailto:${club.email}`}>{club.email}</a>.
                </p>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
