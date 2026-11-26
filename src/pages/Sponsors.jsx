import { Link } from "react-router-dom";
import { sponsors } from "../data";

export default function Sponsors() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Спонсори</p>
          <h1>Партньорите зад клуба</h1>
          <p className="lede">
            Зад Smash Padel стоят партньори, които споделят страстта към спорта. Благодарение на тях организираме турнири,
            класове и ежедневието в залата.
          </p>
        </div>
      </header>
      <section>
        <div className="wrap" style={{ display: "grid", gap: 16 }}>
          {sponsors.map((sponsor) => (
            <article className="card sponsor-row" key={sponsor.name}>
              <img src={sponsor.logo} alt={sponsor.name} style={{ width: "100%", height: 64, objectFit: "contain" }} />
              <div>
                <h3>{sponsor.name}</h3>
                <p>{sponsor.text}</p>
                {sponsor.href && (
                  <a href={sponsor.href} target="_blank" rel="noreferrer">Към {sponsor.name}</a>
                )}
              </div>
            </article>
          ))}
          <div className="note">
            <strong>Искате да сте спонсор?</strong> Промотираме партньори с банери в залата, постове в социалните мрежи
            и присъствие в сайта. Пишете ни или минете през залата.
            <div style={{ marginTop: 12 }}>
              <Link className="btn btn-dark" to="/reklama">Рекламни възможности</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
