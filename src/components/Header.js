import React from "react";
import { NavLink } from "react-router-dom";

import "./Header.scss";

export default function Header() {
  return (
    <header className="header">
      <div className="header__brand">MovieBox</div>

      <nav className="header__nav">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
          end
        >
          Home
        </NavLink>
        <NavLink
          to="/tv-shows"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          TV Shows
        </NavLink>
        <NavLink
          to="/movies"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Movies
        </NavLink>
      </nav>

      <div className="header__search">
        <input
          type="text"
          className="header__search-input"
          placeholder="Search..."
        />
        <button className="header__search-btn">🔍 </button>
      </div>
    </header>
  );
}
