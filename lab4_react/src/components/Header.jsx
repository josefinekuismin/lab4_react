import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-left">
          <button
            className="menu-toggle"
            aria-controls="main-menu"
            aria-expanded="false"
          >
            ☰
          </button>
        </div>

        <Link className="logo" to="/">
          <img src="/images/logo/logo.png" alt="Recepten.se logotyp" />
        </Link>

        <form className="search" action="#" method="get">
          <label htmlFor="q" className="visually-hidden"></label>
          <input
            id="q"
            name="q"
            type="search"
            placeholder="Sök efter ett recept här!"
          />
          <button type="submit" aria-label="Sök">
            <img src="/images/search.png" alt="" />
          </button>
        </form>
      </div>
    </header>
  );
}

export default Header;