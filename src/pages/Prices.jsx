import { useState } from "react";
import { Link } from "react-router-dom";

const days = [
  { id: 1, short: "Пн", weekend: false },
  { id: 2, short: "Вт", weekend: false },
  { id: 3, short: "Ср", weekend: false },
  { id: 4, short: "Чт", weekend: false },
  { id: 5, short: "Пт", weekend: false },
  { id: 6, short: "Сб", weekend: true },
  { id: 0, short: "Нд", weekend: true },
];

const rates = [
  { id: "morning", price: 28, when: "Понеделник – петък", time: "08:00 – 15:00" },
  { id: "evening", price: 32, when: "Понеделник – петък", time: "16:00 – 23:00" },
  { id: "weekend", price: 32, when: "Събота и неделя", time: "всички часове" },
];

export default function Prices() {
  const [day, setDay] = useState(() => new Date().getDay());
  const [evening, setEvening] = useState(false);
  const selectedDay = days.find((item) => item.id === day) ?? days[3];
  const active = selectedDay.weekend ? "weekend" : evening ? "evening" : "morning";
  const price = rates.find((item) => item.id === active).price;

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Цени</p>
          <h1>Колко струва часът</h1>
          <p className="lede">
            От понеделник до неделя. До 15:00 в делничен ден е 28 €, след 16:00 и през уикенда е 32 €.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap prices">
          <div className="price-panel">
            <div>
              <p className="kicker" style={{ color: "var(--lime)" }}>За избрания час</p>
              <div className="price-big" aria-live="polite">
                {price} <small>€ / час</small>
              </div>
              <p>
                {active === "weekend"
                  ? "Събота и неделя са 32 € през целия ден."
                  : active === "evening"
                    ? "След 16:00 в делничен ден часът е 32 €."
                    : "До 15:00 включително, в делничен ден, часът е 28 €."}
              </p>
              <Link
                className="btn btn-lime"
                to="/zapazi"
                state={{ weekday: day, evening: !selectedDay.weekend && evening }}
              >
                Запази този час
              </Link>
            </div>
            <div className="picker">
              <div className="day-row" role="group" aria-label="Ден от седмицата">
                {days.map((item) => (
                  <button
                    key={item.short}
                    type="button"
                    className={day === item.id ? "chip on" : "chip"}
                    onClick={() => setDay(item.id)}
                  >
                    {item.short}
                  </button>
                ))}
              </div>
              <div className="day-row slot-row" role="group" aria-label="Част от деня">
                <button
                  type="button"
                  className={active === "morning" ? "chip wide on" : "chip wide"}
                  onClick={() => setEvening(false)}
                  disabled={selectedDay.weekend}
                >
                  08:00 – 15:00
                </button>
                <button
                  type="button"
                  className={active === "evening" ? "chip wide on" : "chip wide"}
                  onClick={() => setEvening(true)}
                  disabled={selectedDay.weekend}
                >
                  16:00 – 23:00
                </button>
              </div>
            </div>
          </div>

          <div className="rate-grid">
            {rates.map((rate) => (
              <article key={rate.id} className={active === rate.id ? "rate on" : "rate"}>
                <b>{rate.price} €</b>
                <strong>{rate.when}</strong>
                <span>{rate.time}</span>
              </article>
            ))}
          </div>

          <article className="pass">
            <div>
              <span>Абонаментна карта</span>
              <strong>105 €</strong>
            </div>
            <p>
              20 посещения в ниските часове, от 08:00 до 15:00 включително. Картата важи и през уикенда.
              Излиза 5,25 € на посещение.
            </p>
          </article>

          <div className="grid-3">
            <article className="card">
              <h3>Ракети</h3>
              <p className="gear-price">0 € <small>/ 3 €</small></p>
              <p>Безплатни ракети за възрастни и деца. Ракета с по-високо качество се наема за 3 €.</p>
            </article>
            <article className="card">
              <h3>Топки</h3>
              <p className="gear-price">0 € <small>/ 8 €</small></p>
              <p>Топките за игра са безплатни. Babolat Court, кутия с 3 броя, е 8 €.</p>
            </article>
            <article className="card">
              <h3>Тренировка</h3>
              <p className="gear-price">час</p>
              <p>
                Час с треньор се уговаря директно с избрания човек от екипа.{" "}
                <Link to="/treniori">Виж треньорите</Link>.
              </p>
            </article>
          </div>

          <div className="rule-grid">
            <article className="card">
              <div className="index">12 ч</div>
              <h3>Безплатен отказ</h3>
              <p>
                Резервацията се анулира безплатно най-късно до 12 часа преди началото. В Click&Play стандартът е 24 часа,
                а политиката на Smash Padel е 12.
              </p>
            </article>
            <article className="card">
              <div className="index">след това</div>
              <h3>Късен отказ</h3>
              <p>
                Ако се наложи по-късно, обадете се веднага или пуснете часа в WhatsApp групата на клуба, за да се намерят заместници.
              </p>
            </article>
          </div>

          <div className="hero-actions">
            <Link className="btn btn-lime" to="/zapazi">
              Запази час
            </Link>
            <Link className="btn btn-line" to="/kontakt">Въпрос за цена</Link>
          </div>
        </div>
      </section>
    </>
  );
}
