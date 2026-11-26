import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { coaches } from "../data";

const OPEN = 8 * 60;
const CLOSE = 23 * 60;
const STORE = "smashpadel-bookings";
const WEEKDAYS = ["неделя", "понеделник", "вторник", "сряда", "четвъртък", "петък", "събота"];
const SHORT = ["нд", "пн", "вт", "ср", "чт", "пт", "сб"];

function atNoon(date) {
  const next = new Date(date);
  next.setHours(12, 0, 0, 0);
  return next;
}

function addDays(date, count) {
  const next = atNoon(date);
  next.setDate(next.getDate() + count);
  return next;
}

function iso(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function clock(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function startsFor(duration) {
  const slots = [];
  for (let minute = OPEN; minute + duration <= CLOSE; minute += 30) slots.push(minute);
  return slots;
}

function isPast(date, minute) {
  const now = new Date();
  if (iso(date) !== iso(now)) return false;
  return minute <= now.getHours() * 60 + now.getMinutes();
}

function rateAt(date, minute) {
  const day = date.getDay();
  if (day === 0 || day === 6) return 32;
  return minute < 16 * 60 ? 28 : 32;
}

function courtPrice(date, start, duration) {
  let total = 0;
  for (let step = 0; step < duration; step += 30) total += rateAt(date, start + step) / 2;
  return total;
}

function loadSaved() {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(STORE) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAll(items) {
  sessionStorage.setItem(STORE, JSON.stringify(items));
}

export default function Book() {
  const location = useLocation();
  const preset = location.state ?? {};
  const dates = useMemo(() => Array.from({ length: 14 }, (_, index) => addDays(new Date(), index)), []);
  const [kind, setKind] = useState(preset.kind === "train" ? "train" : "court");
  const [date, setDate] = useState(() => {
    if (preset.weekday == null) return dates[0];
    return dates.find((item) => item.getDay() === preset.weekday) ?? dates[0];
  });
  const [duration, setDuration] = useState(60);
  const [start, setStart] = useState(() => (preset.evening ? 16 * 60 : OPEN));
  const [coach, setCoach] = useState(() => (
    coaches.some((person) => person.name === preset.coach) ? preset.coach : coaches[0].name
  ));
  const [racket, setRacket] = useState(0);
  const [balls, setBalls] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);
  const [saved, setSaved] = useState(loadSaved);

  const minutes = kind === "train" ? 60 : duration;
  const options = startsFor(minutes);
  const activeStart = options.includes(start) && !isPast(date, start)
    ? start
    : options.find((minute) => !isPast(date, minute)) ?? options[0];
  const play = kind === "court" ? courtPrice(date, activeStart, minutes) : 0;
  const extras = kind === "court" ? racket + balls : 0;
  const total = play + extras;
  const mixed = kind === "court" && rateAt(date, activeStart) !== rateAt(date, activeStart + minutes - 30);
  const priceLine = kind === "train"
    ? "Часът с треньор се уговаря директно с избрания човек. Тук няма отделна цена."
    : mixed
      ? `Часът минава през 16:00, затова сумата е ${total} €.`
      : rateAt(date, activeStart) === 28
        ? `Делничен час до 15:00 включително е ${total} €.`
        : `Този час е ${total} €.`;

  useEffect(() => {
    if (start !== activeStart) setStart(activeStart);
  }, [start, activeStart]);

  function remember(next) {
    saveAll(next);
    setSaved(next);
  }

  function onSubmit(event) {
    event.preventDefault();
    if (isPast(date, activeStart)) {
      setError("Този час вече е минал. Избери друг.");
      return;
    }
    if (!name.trim() || !phone.trim()) {
      setError("Попълни име и телефон, за да остане часът в този раздел.");
      return;
    }
    const item = {
      id: `${Date.now()}`,
      code: `SP-${Math.floor(1000 + Math.random() * 9000)}`,
      kind,
      date: iso(date),
      label: `${WEEKDAYS[date.getDay()]}, ${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`,
      start: clock(activeStart),
      end: clock(activeStart + minutes),
      minutes,
      coach: kind === "train" ? coach : "",
      racket: kind === "court" ? racket : 0,
      balls: kind === "court" ? balls : 0,
      total: kind === "court" ? total : null,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    };
    remember([item, ...saved]);
    setDone(item);
    setError("");
  }

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Резервация</p>
          <h1>Запази час</h1>
          <p className="lede">
            Корт или тренировка, дата и час. Заявката остава в този раздел на браузъра и не се изпраща към клуба.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap book">
          <div className="book-main">
            {done && (
              <article className="book-done">
                <span>Записано тук · {done.code}</span>
                <strong>
                  {done.kind === "train" ? "Тренировка" : "Корт"} {done.start}–{done.end}
                </strong>
                <p>
                  {done.label}. {done.name}, {done.phone}.
                  {done.total == null ? " Цената се уговаря с треньора." : ` Сума ${done.total} €.`}
                  {" "}Клубът не получава тази заявка.
                </p>
                <button className="btn btn-dark" type="button" onClick={() => setDone(null)}>Нов час</button>
              </article>
            )}

            <form id="reserve" className="card book-form form" onSubmit={onSubmit}>
              <h3>Какво</h3>
              <div className="filters" role="group" aria-label="Вид час">
                <button type="button" className={kind === "court" ? "filter on" : "filter"} onClick={() => setKind("court")}>Корт</button>
                <button type="button" className={kind === "train" ? "filter on" : "filter"} onClick={() => setKind("train")}>Тренировка</button>
              </div>

              <h3>Кога</h3>
              <div className="date-row" role="group" aria-label="Дата">
                {dates.map((item) => {
                  const on = iso(item) === iso(date);
                  return (
                    <button
                      key={iso(item)}
                      type="button"
                      className={on ? "date-btn on" : "date-btn"}
                      onClick={() => setDate(item)}
                    >
                      {SHORT[item.getDay()]}
                      <span>{item.getDate()}.{item.getMonth() + 1}</span>
                    </button>
                  );
                })}
              </div>

              {kind === "court" && (
                <div className="filters" role="group" aria-label="Продължителност">
                  {[60, 90, 120].map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={duration === value ? "filter on" : "filter"}
                      onClick={() => setDuration(value)}
                    >
                      {value === 60 ? "1 час" : value === 90 ? "90 мин" : "2 часа"}
                    </button>
                  ))}
                </div>
              )}

              <div className="hours" role="group" aria-label="Начален час">
                {options.map((minute) => {
                  const past = isPast(date, minute);
                  return (
                    <button
                      key={minute}
                      type="button"
                      className={minute === activeStart ? "hour on" : "hour"}
                      disabled={past}
                      onClick={() => setStart(minute)}
                    >
                      {clock(minute)}
                    </button>
                  );
                })}
              </div>

              {kind === "train" && (
                <>
                  <h3>Треньор</h3>
                  <div className="filters" role="group" aria-label="Треньор">
                    {coaches.map((person) => (
                      <button
                        key={person.name}
                        type="button"
                        className={coach === person.name ? "filter on" : "filter"}
                        onClick={() => setCoach(person.name)}
                      >
                        {person.name}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {kind === "court" && (
                <>
                  <h3>Екипировка</h3>
                  <div className="filters" role="group" aria-label="Ракета">
                    <button type="button" className={racket === 0 ? "filter on" : "filter"} onClick={() => setRacket(0)}>
                      Безплатна ракета <span>0 €</span>
                    </button>
                    <button type="button" className={racket === 3 ? "filter on" : "filter"} onClick={() => setRacket(3)}>
                      По-добра ракета <span>3 €</span>
                    </button>
                  </div>
                  <div className="filters" role="group" aria-label="Топки">
                    <button type="button" className={balls === 0 ? "filter on" : "filter"} onClick={() => setBalls(0)}>
                      Топки за игра <span>0 €</span>
                    </button>
                    <button type="button" className={balls === 8 ? "filter on" : "filter"} onClick={() => setBalls(8)}>
                      Babolat Court <span>8 €</span>
                    </button>
                  </div>
                </>
              )}

              <h3>За кого</h3>
              <label>
                Име
                <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
              </label>
              <label>
                Телефон
                <input value={phone} onChange={(event) => setPhone(event.target.value)} type="tel" autoComplete="tel" required />
              </label>
              <label>
                Имейл
                <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" />
              </label>
              {error && <p className="form-error">{error}</p>}
              <p className="fine">Отказът в клуба е безплатен до 12 часа преди началото. Тази страница не анулира и не потвърждава час.</p>
            </form>

            <aside className="book-preview" aria-live="polite">
              <div>
                <p className="kicker">Избраният час</p>
                <ul>
                  <li>{kind === "train" ? "Тренировка" : "Корт"} · {minutes === 60 ? "1 час" : minutes === 90 ? "90 мин" : "2 часа"}</li>
                  <li>{WEEKDAYS[date.getDay()]}, {date.getDate()}.{date.getMonth() + 1}</li>
                  <li>{clock(activeStart)} – {clock(activeStart + minutes)}</li>
                  {kind === "train" && <li>{coach}</li>}
                  {kind === "court" && racket > 0 && <li>По-добра ракета</li>}
                  {kind === "court" && balls > 0 && <li>Babolat Court</li>}
                </ul>
                <p>{priceLine}</p>
              </div>
              <button className="btn btn-lime" type="submit" form="reserve">Запази часа</button>
            </aside>

            {saved.length > 0 && (
              <div className="saved">
                <h3>В този раздел</h3>
                {saved.map((item) => (
                  <article key={item.id}>
                    <div>
                      <strong>{item.code}</strong>
                      <span>
                        {item.kind === "train" ? "Тренировка" : "Корт"} · {item.label} · {item.start}–{item.end}
                        {item.coach ? ` · ${item.coach}` : ""}
                        {item.total == null ? "" : ` · ${item.total} €`}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-line"
                      onClick={() => {
                        remember(saved.filter((entry) => entry.id !== item.id));
                        if (done?.id === item.id) setDone(null);
                      }}
                    >
                      Махни
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
