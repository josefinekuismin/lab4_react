import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <nav id="main-menu" className="site-nav" aria-label="Huvudmeny">
      <ul>
        <li className="has-submenu">
          <span className="nav-label">Recept </span>

          <ul className="submenu">
            <li>
              <NavLink to="../bakverk">Bakverk</NavLink>
            </li>
            <li>
              <NavLink to="../matratter">Maträtter</NavLink>
            </li>
            <li>
              <NavLink to="../sasong">Säsong</NavLink>
            </li>
            <li>
              <NavLink to="../tema">Tema</NavLink>
            </li>
          </ul>
        </li>

        <li>
          <NavLink to="../matochbaktips">Mat- och baktips</NavLink>
        </li>

        <li>
          <NavLink to="../veckomeny">Veckomeny</NavLink>
        </li>

        <li>
          <NavLink to="../matblogg">Matblogg</NavLink>
        </li>

        <li>
          <NavLink to="../viktochhalsa">Vikt & hälsa</NavLink>
        </li>

        <li>
          <NavLink to="../om-oss">Om oss</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;