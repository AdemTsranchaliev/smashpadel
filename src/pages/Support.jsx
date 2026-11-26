import { Link } from "react-router-dom";
import { club } from "../data";

const faqs = [
  {
    q: "Как да запазя корт или участие в турнир?",
    a: "Корт или тренировка се избират от „Запази час“. Заявката остава в браузъра и не стига до клуба. На рецепция също може да се запази час. За турнир следете новините и социалните мрежи.",
  },
  {
    q: "Как се заплаща?",
    a: "На място в залата – в брой или с карта. Онлайн плащания през MyPOS се подготвят.",
  },
  {
    q: "Мога ли да започна, ако никога не съм играл?",
    a: "Да. Треньорите работят с деца и възрастни от всяко ниво, а в залата има безплатни ракети и топки.",
  },
  {
    q: "Какво е Американа?",
    a: "Социален формат, при който партньорите се сменят след всеки гейм. Подходящ е за нови запознанства и забавление.",
  },
];

export default function Support() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Обслужване</p>
          <h1>Помощ преди и след мача</h1>
          <p className="lede">
            Контакти, услуги и кратки отговори. Целта е времето в залата и на корта да е приятно.
          </p>
        </div>
      </header>
      <section>
        <div className="wrap split">
          <div>
            <article className="card" style={{ marginBottom: 16 }}>
              <h3>Контакти</h3>
              <p>
                {club.phones.map((phone) => phone.label).join(" или ")}
                <br />
                {club.email}
                <br />
                {club.address}
                <br />
                {club.hours}
              </p>
              <p>Отговаряме възможно най-скоро, в рамките на 24 часа.</p>
            </article>
            <article className="card">
              <h3>Услуги</h3>
              <p>Наем на кортове, тренировки, Американа, месечни турнири, напитки, храна и спортни аксесоари.</p>
              <Link to="/ceni">Към цените</Link>
            </article>
          </div>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q} open>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
            <p>
              Следете <a href={club.facebook} target="_blank" rel="noreferrer">Facebook</a> и{" "}
              <a href={club.instagram} target="_blank" rel="noreferrer">Instagram</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
