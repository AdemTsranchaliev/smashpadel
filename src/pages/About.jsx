import { Link } from "react-router-dom";
import { asset } from "../asset";
import { club } from "../data";

export default function About() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">За нас</p>
          <h1>Първият падел клуб в Пловдив</h1>
          <p className="lede">
            Създаден през 2024 от група ентусиасти, които години наред са играли падел в различни страни
            и избраха Пловдив за дом на първия си клуб.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap about">
          <div className="split">
            <div className="prose">
              <p>
                Идеята се роди от страстта към този бързо развиващ се спорт и от опита, натрупан и в падела, и в тениса.
                Целта е да развием спорта в България и да създадем пространство, където хората се наслаждават на падела
                и на активния начин на живот.
              </p>
              <p>
                Клубът официално отваря врати на 22.02.2025. Залата е на бул. „Асеновградско шосе“ 11, кв. Тракия —
                удобно и с градски транспорт, и с автомобил.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-lime" to="/zapazi">Запази час</Link>
                <a className="btn btn-line" href={club.mapUrl} target="_blank" rel="noreferrer">Намери ни</a>
              </div>
            </div>
            <img className="about-photo" src={asset("/images/court.jpg")} alt="Корт в залата на Smash Padel" />
          </div>

          <div className="rate-grid">
            <article className="rate">
              <b>2024</b>
              <strong>Създаден</strong>
              <span>Ентусиасти с опит в падела и тениса</span>
            </article>
            <article className="rate on">
              <b>22.02</b>
              <strong>Откриване</strong>
              <span>2025, официално в Пловдив</span>
            </article>
            <article className="rate">
              <b>11</b>
              <strong>Кв. Тракия</strong>
              <span>Бул. „Асеновградско шосе“</span>
            </article>
          </div>

          <article className="price-panel about-mission">
            <div>
              <p className="kicker" style={{ color: "var(--lime)" }}>Нашата мисия</p>
              <h2>Паделът да има общност тук</h2>
            </div>
            <p>
              Промотираме падела в България и искаме да вдъхновим младите хора да се включат в активен спортен живот.
              Чрез Smash Padel изграждаме общност от ентусиасти и спортисти, които развиват умения, състезават се
              и се забавляват в приятелска атмосфера.
            </p>
          </article>

          <div className="grid-3">
            <article className="card">
              <div className="index">01</div>
              <h3>Средата</h3>
              <p>Уютна и гостоприемна зала, в която всеки може да тренира и да се почувства добре дошъл — от първата ракета до мача.</p>
            </article>
            <article className="card">
              <div className="index">02</div>
              <h3>Мястото</h3>
              <p>Комуникативна локация в Пловдив. Наоколо има тенис кортове, футболни игрища и фитнеси.</p>
            </article>
            <article className="card">
              <div className="index">03</div>
              <h3>Хората</h3>
              <p>Клубът е за нови играчи и за хора, които търсят предизвикателство. На учениците отделяме специално внимание и достъпни цени.</p>
            </article>
          </div>

          <div className="split">
            <img className="about-photo" src={asset("/images/opening.png")} alt="Откриване на Smash Padel" />
            <div>
              <p className="kicker">Накъде вървим</p>
              <h2 className="about-next">Общност, после състезания</h2>
              <div className="next-list">
                <p><strong>Пловдив.</strong> Активна падел общност в града, с тренировки, Американа и месечни турнири.</p>
                <p><strong>България.</strong> Домакинство на официални състезания.</p>
                <p><strong>Партньори.</strong> Училища, спортни организации и програми, както и нови треньори в екипа.</p>
              </div>
              <div className="hero-actions">
                <Link className="btn btn-dark" to="/treniori">Треньорите</Link>
                <Link className="btn btn-line" to="/igra">Как се играе</Link>
                <Link className="btn btn-line" to="/ceni">Цени</Link>
              </div>
            </div>
          </div>

          <article className="pass">
            <div>
              <span>Пишете ни</span>
              <a href={`mailto:${club.email}`}>{club.email}</a>
            </div>
            <p>
              Въпрос за падела, игрищата или първата тренировка? Обадете се на{" "}
              {club.phones.map((phone, index) => (
                <span key={phone.href}>
                  {index > 0 ? " и " : ""}
                  <a href={phone.href}>{phone.label}</a>
                </span>
              ))}
              .
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
