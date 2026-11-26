import { useState } from "react";
import { Link } from "react-router-dom";
import { club } from "../data";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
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
          <p className="kicker">Контакт</p>
          <h1>Елате или пишете</h1>
          <p className="lede">
            Екипът помага с въпроси, резервации и събития. Предложения как да подобрим залата също са добре дошли.
          </p>
        </div>
      </header>
      <section>
        <div className="wrap split">
          <div style={{ display: "grid", gap: 16 }}>
            <article className="card">
              <h3>{club.legal}</h3>
              <p>
                {club.address}
                <br />
                Работно време за връзка: {club.hours}
              </p>
              <p>
                {club.phones.map((phone) => (
                  <span key={phone.href}>
                    <a href={phone.href}>{phone.label}</a>
                    <br />
                  </span>
                ))}
                <a href={`mailto:${club.email}`}>{club.email}</a>
              </p>
              <div className="hero-actions">
                <Link className="btn btn-lime" to="/zapazi">Запази час</Link>
                <a className="btn btn-line" href={club.mapUrl} target="_blank" rel="noreferrer">Намери ни</a>
              </div>
            </article>
            <iframe className="map" title="Карта Smash Padel" src={club.mapEmbed} loading="lazy" />
          </div>
          <form className="card form" onSubmit={onSubmit}>
            <h3>Пишете ни</h3>
            <label>Име<input name="name" required /></label>
            <label>Имейл<input name="email" type="email" required /></label>
            <label>Телефон<input name="phone" /></label>
            <label>Съобщение<textarea name="message" rows={6} required /></label>
            <button className="btn btn-dark" type="submit">Запази съобщението тук</button>
            {sent && (
              <>
                <p style={{ whiteSpace: "pre-wrap" }}>{sent}</p>
                <p>
                  Съобщението е на тази страница и не се изпраща. За да стигне до клуба, пиши на{" "}
                  <a href={`mailto:${club.email}`}>{club.email}</a> или се обади.
                </p>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
