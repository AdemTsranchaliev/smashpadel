import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../asset";
import { club, coaches, posts, sponsors } from "../data";

const ticker = ["Американа", "Турнири", "Тренировки", "Наем на кортове", "Пловдив", "Кв. Тракия"];
const points = ["0", "15", "30", "40", "Гейм"];

const modes = [
  {
    id: "court",
    index: "01",
    title: "Корт",
    text: "Наем всеки ден от 08:00 до 23:00. В залата има безплатни ракети и топки за възрастни и деца, а по-добрите ракети се взимат под наем.",
    to: "/ceni",
    cta: "Виж цените",
  },
  {
    id: "americana",
    index: "02",
    title: "Американа",
    text: "Социален формат: партньорите се сменят след всеки гейм. Играе се на всеки две седмици — за нови запознанства и мач без да търсиш постоянна двойка.",
    to: "/novini/kalendar-dekemvri-ianuari",
    cta: "Виж календара",
  },
  {
    id: "train",
    index: "03",
    title: "Тренировка",
    text: "Шестима треньори за първа ракета, техника и състезателна подготовка. Часът се запазва директно при избрания треньор.",
    to: "/treniori",
    cta: "Екипът",
  },
  {
    id: "cup",
    index: "04",
    title: "Турнир",
    text: "Веднъж месечно има турнир в залата — нива, групова фаза и елиминации. Записването и датите са в новините.",
    to: "/novini",
    cta: "Турнирите",
  },
];

const days = [
  { id: 1, short: "Пн", weekend: false },
  { id: 2, short: "Вт", weekend: false },
  { id: 3, short: "Ср", weekend: false },
  { id: 4, short: "Чт", weekend: false },
  { id: 5, short: "Пт", weekend: false },
  { id: 6, short: "Сб", weekend: true },
  { id: 0, short: "Нд", weekend: true },
];

function initials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export default function Home() {
  const latest = posts.slice(0, 4);
  const [point, setPoint] = useState(0);
  const [mode, setMode] = useState(modes[0]);
  const [day, setDay] = useState(() => new Date().getDay());
  const [evening, setEvening] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return undefined;
    const timer = window.setInterval(() => {
      setPoint((value) => (value + 1) % points.length);
    }, 900);
    return () => window.clearInterval(timer);
  }, []);

  const selectedDay = days.find((item) => item.id === day) ?? days[3];
  const price = selectedDay.weekend || evening ? 32 : 28;
  const active = modes.find((item) => item.id === mode.id) ?? modes[0];

  return (
    <>
      <div className="wrap hero">
        <div>
          <p className="kicker">Първият падел клуб в Пловдив · от 2024</p>
          <div className="scorebug" aria-hidden="true">
            {points.map((label, index) => (
              <span key={label} className={index === point ? "on" : ""}>
                {label}
              </span>
            ))}
          </div>
          <h1>
            Играй <span>падел</span> в Пловдив
          </h1>
          <p className="lede">
            Smash Padel е създаден от ентусиасти, които искат паделът да има дом в града.
            Кортове, треньори и турнири за нови играчи и за хора, които вече търсят мач.
            Залата е на бул. „Асеновградско шосе“ 11, кв. Тракия.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-lime" to="/zapazi">
              Запази час
            </Link>
            <a className="btn btn-line" href={club.mapUrl} target="_blank" rel="noreferrer">
              Намери ни
            </a>
            <Link className="btn btn-line" to="/kontakt">
              Свържи се с нас
            </Link>
          </div>
          <div className="hero-facts">
            <div>
              <strong>4000+</strong>
              <span>игрални часа месечно</span>
            </div>
            <div>
              <strong>08–23</strong>
              <span>часове за корт всеки ден</span>
            </div>
            <div>
              <strong>1×</strong>
              <span>турнир всеки месец</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <img className="court" src={asset("/images/court.jpg")} alt="Игра на корт в залата на Smash Padel" />
          <img className="mark-float" src={asset("/images/mark.png")} alt="" />
          <div className="glass-card">
            <small>Кв. Тракия</small>
            <strong>Асеновградско<br />шосе 11</strong>
          </div>
          <div className="rally" aria-hidden="true">
            <svg viewBox="0 0 120 180">
              <rect x="4" y="4" width="112" height="172" rx="10" />
              <line x1="4" y1="90" x2="116" y2="90" />
              <line x1="40" y1="90" x2="40" y2="138" />
              <line x1="80" y1="90" x2="80" y2="138" />
              <line x1="40" y1="42" x2="80" y2="42" />
              <line x1="40" y1="138" x2="80" y2="138" />
              <rect x="52" y="86" width="16" height="8" />
            </svg>
            <span className="rally-ball" />
          </div>
        </div>
      </div>

      <div className="band" aria-hidden="true">
        <div className="marquee">
          {[...ticker, ...ticker].map((item, index) => (
            <span key={index}>
              <i>●</i>
              {item}
            </span>
          ))}
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Как се играе тук</p>
              <h2>Избери си мача</h2>
            </div>
            <Link className="btn btn-line" to="/igra">Правилата</Link>
          </div>
          <div className="match-board">
            <div className="mode-list" role="tablist" aria-label="Формати в клуба">
              {modes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active.id === item.id}
                  className={active.id === item.id ? "mode on" : "mode"}
                  onClick={() => setMode(item)}
                >
                  <span>{item.index}</span>
                  {item.title}
                </button>
              ))}
            </div>
            <article className="mode-stage">
              <p className="kicker">Формат</p>
              <h3>{active.title}</h3>
              <p>{active.text}</p>
              <Link className="btn btn-lime" to={active.to}>{active.cta}</Link>
            </article>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="price-panel">
            <div>
              <p className="kicker" style={{ color: "var(--lime)" }}>Цена за часа</p>
              <div className="price-big" aria-live="polite">
                {price} <small>€</small>
              </div>
              <p>
                {selectedDay.weekend
                  ? "Събота и неделя са 32 € за всички часове."
                  : evening
                    ? "След 16:00 в делничен ден часът е 32 €."
                    : "До 15:00 в делничен ден часът е 28 €."}
              </p>
              <div className="hero-actions">
                <Link
                  className="btn btn-lime"
                  to="/zapazi"
                  state={{ weekday: day, evening: !selectedDay.weekend && evening }}
                >
                  Запази този час
                </Link>
                <Link className="btn btn-ghost" to="/ceni">Ценова листа</Link>
              </div>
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
              <div className="day-row" role="group" aria-label="Част от деня">
                <button
                  type="button"
                  className={!evening ? "chip wide on" : "chip wide"}
                  onClick={() => setEvening(false)}
                  disabled={selectedDay.weekend}
                >
                  08:00 – 15:00
                </button>
                <button
                  type="button"
                  className={evening ? "chip wide on" : "chip wide"}
                  onClick={() => setEvening(true)}
                  disabled={selectedDay.weekend}
                >
                  16:00 – 23:00
                </button>
              </div>
              <p className="picker-note">Карта за 20 посещения до 15:00, включително уикенд: 105 €.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Новини и събития</p>
              <h2>Какво предстои на корта</h2>
            </div>
            <Link className="btn btn-line" to="/novini">Всички новини</Link>
          </div>
          <div className="rail">
            {latest.map((post) => (
              <Link key={post.slug} to={`/novini/${post.slug}`} className="rail-card">
                <img src={post.image} alt="" />
                <div>
                  <span>{post.category}</span>
                  <h3>{post.title}</h3>
                  <small>{post.dateLabel}</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Треньори</p>
              <h2>Екип за всяко ниво</h2>
            </div>
            <Link className="btn btn-line" to="/treniori">Целият екип</Link>
          </div>
          <div className="lineup">
            {coaches.map((coach) => (
              <Link key={coach.name} to="/treniori" state={{ coach: coach.name }} className="lineup-card">
                {coach.photo ? (
                  <img src={coach.photo} alt="" />
                ) : (
                  <span>{initials(coach.name)}</span>
                )}
                <strong>{coach.name}</strong>
                <small>{coach.role.split(" · ")[0]}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Партньори</p>
              <h2>Спонсори на клуба</h2>
            </div>
            <Link className="btn btn-line" to="/sponsori">Партньорство</Link>
          </div>
          <div className="logo-row">
            {sponsors.map((sponsor) => (
              <Link key={sponsor.name} to="/sponsori" className="logo-card">
                <img src={sponsor.logo} alt="" />
                <strong>{sponsor.name}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
