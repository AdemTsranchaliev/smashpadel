import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { asset } from "../asset";
import { nav } from "../data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <NavLink to="/" className="brand" aria-label="Smash Padel начало">
          <img src={asset("/images/logo.png")} alt="Smash Padel" />
        </NavLink>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Меню
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="Основна навигация">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link className="btn btn-lime header-cta" to="/zapazi">
          Запази час
        </Link>
      </div>
    </header>
  );
}
