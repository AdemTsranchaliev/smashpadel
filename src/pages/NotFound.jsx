import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <header className="page-head">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1>Тази страница я няма на корта</h1>
        <p className="lede">Върнете се към началото или запазете час директно.</p>
        <Link className="btn btn-dark" to="/">Към началото</Link>
      </div>
    </header>
  );
}
