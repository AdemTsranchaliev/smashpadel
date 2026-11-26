import { Link } from "react-router-dom";
import { asset } from "../asset";
import { club } from "../data";

const clubLinks = [
  { to: "/za-nas", label: "За нас" },
  { to: "/ceni", label: "Цени" },
  { to: "/treniori", label: "Треньори" },
  { to: "/novini", label: "Новини" },
  { to: "/igra", label: "Как се играе" },
];

const infoLinks = [
  { to: "/sponsori", label: "Спонсори" },
  { to: "/kontakt", label: "Контакт" },
  { to: "/obslujvane", label: "Обслужване" },
  { to: "/reklama", label: "Реклама" },
  { to: "/poveritelnost", label: "Поверителност" },
];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.5 8.5V6.7c0-.7.5-1 1.2-1H17V3h-2.2C12.1 3 11 4.6 11 6.5v2H9v2.7h2V21h2.8v-9.8h2.2l.3-2.7h-2.5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 1.8H8A3.2 3.2 0 0 0 4.8 8v8A3.2 3.2 0 0 0 8 19.2h8A3.2 3.2 0 0 0 19.2 16V8A3.2 3.2 0 0 0 16 4.8zM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8zM17.3 6.4a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <div className="footer-brand">
            <img src={asset("/images/mark.png")} alt="" />
            <div>
              <strong>Smash Padel</strong>
              <span>{club.legal}</span>
            </div>
          </div>
          <p className="footer-tag">{club.tagline}</p>
          <div className="socials">
            <a href={club.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href={club.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div>
          <h3>Елате</h3>
          <p>
            <a href={club.mapUrl} target="_blank" rel="noreferrer">{club.address}</a>
          </p>
          <p>Корт {club.courtHours}</p>
          <p>{club.hours}</p>
          <p>
            {club.phones.map((phone) => (
              <a key={phone.href} href={phone.href}>{phone.label}</a>
            ))}
            <a href={`mailto:${club.email}`}>{club.email}</a>
          </p>
          <Link className="btn btn-lime" to="/zapazi">Запази час</Link>
        </div>

        <div>
          <h3>Клубът</h3>
          <div className="footer-cols">
            <ul>
              {clubLinks.map((item) => (
                <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
            <ul>
              {infoLinks.map((item) => (
                <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} {club.legal}</span>
        <span>Пловдив · кв. Тракия</span>
      </div>
    </footer>
  );
}
