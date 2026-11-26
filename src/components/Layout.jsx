import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.classList.toggle("on-book", pathname === "/zapazi");
    return () => document.body.classList.remove("on-book");
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#content">
        Към съдържанието
      </a>
      <Header />
      <main id="content">
        <Outlet />
      </main>
      {pathname !== "/zapazi" && (
        <Link className="btn btn-lime mobile-book" to="/zapazi">
          Запази час
        </Link>
      )}
      <Footer />
    </>
  );
}
