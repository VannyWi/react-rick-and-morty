import { NavLink } from "react-router-dom";

function Menu() {
  return (
    <nav className="navbar navbar-expand navbar-dark app-menu">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          <img
            src="/Rick_and_Morty.svg"
            alt="Rick and Morty"
            className="menu-logo"
          />
        </NavLink>
        <div className="navbar-nav">
          <NavLink
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            to="/"
          >
            Home
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Menu;
