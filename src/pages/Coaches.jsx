import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { asset } from "../asset";
import { coaches } from "../data";

function initials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 3.8h2.1l1.2 3-1.4 1.1a12.5 12.5 0 0 0 5.9 5.9l1.1-1.4 3 1.2v2.1c0 .7-.5 1.3-1.2 1.4A14.2 14.2 0 0 1 5.8 5c.1-.7.7-1.2 1.4-1.2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6.5h16v11H4v-11zm8 6.2 6.2-4.4H5.8L12 12.7z" />
    </svg>
  );
}

export default function Coaches() {
  const location = useLocation();
  const rosterRef = useRef(null);
  const [name, setName] = useState(() => {
    const wanted = location.state?.coach;
    return coaches.some((coach) => coach.name === wanted) ? wanted : coaches[0].name;
  });
  const activeIndex = Math.max(0, coaches.findIndex((coach) => coach.name === name));
  const active = coaches[activeIndex];

  useEffect(() => {
    const selected = rosterRef.current?.querySelector(".on");
    selected?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [name]);

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Треньори</p>
          <h1>Хората на корта</h1>
          <p className="lede">
            Шестима треньори за първа ракета, техника и състезателна подготовка. Избери човек и запази часа при него.
          </p>
        </div>
      </header>
      <section>
        <div className="wrap coach-board">
          <div className="coach-roster" role="tablist" aria-label="Треньор" ref={rosterRef}>
            {coaches.map((coach, index) => (
              <button
                key={coach.name}
                type="button"
                role="tab"
                id={`coach-tab-${index}`}
                aria-selected={active.name === coach.name}
                aria-controls="coach-profile"
                className={active.name === coach.name ? "coach-slot on" : "coach-slot"}
                onClick={() => setName(coach.name)}
              >
                {coach.photo ? (
                  <img src={coach.photo} alt="" />
                ) : (
                  <span className="mark">{initials(coach.name)}</span>
                )}
                <strong>{coach.name}</strong>
              </button>
            ))}
          </div>

          <article
            className="coach-profile"
            id="coach-profile"
            role="tabpanel"
            aria-labelledby={`coach-tab-${activeIndex}`}
          >
            <div className="coach-portrait">
              {active.photo ? (
                <img src={active.photo} alt="" />
              ) : (
                <>
                  <img className="watermark" src={asset("/images/mark.png")} alt="" />
                  <span className="mark">{initials(active.name)}</span>
                </>
              )}
              <span className="coach-no">{String(activeIndex + 1).padStart(2, "0")}</span>
            </div>
            <div className="coach-bio">
              <h2>{active.name}</h2>
              <ul className="coach-tags">
                {active.role.split(" · ").map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <p>{active.text}</p>
              <div className="coach-actions">
                <a className="coach-contact" href={active.phoneHref}>
                  <PhoneIcon />
                  {active.phone}
                </a>
                <a className="coach-contact" href={`mailto:${active.email}`}>
                  <MailIcon />
                  {active.email}
                </a>
                <Link className="btn btn-lime" to="/zapazi" state={{ kind: "train", coach: active.name }}>
                  Запази час
                </Link>
              </div>
            </div>
          </article>

          <article className="pass">
            <div>
              <span>Екипът расте</span>
              <strong>Търсим</strong>
            </div>
            <p>
              Мотивирани треньори, включително за бъдеща детска школа. Ако обичате спорта и работата с хора, пишете на екипа.
              <Link to="/kontakt"> Свържи се</Link>
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
