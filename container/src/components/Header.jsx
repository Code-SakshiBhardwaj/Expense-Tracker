import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../store/ThemeContext";

const Header = () => {
  const { theme, layout, toggleTheme, toggleLayout } = useTheme();

  const isTabActive = (isActive) => {
    if (isActive && layout === "tab") {
      return "active";
    }
    return "";
  };

  return (
    <div className="header">
      <p className="title">Micro Frontend</p>
      <ul className="header-left">
        <li>
          <NavLink
            className={({ isActive, isPending }) => isTabActive(isActive)}
            to="/dashboard"
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive, isPending }) => isTabActive(isActive)}
            to="/transactions"
          >
            Transactions
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive, isPending }) => isTabActive(isActive)}
            to="/budget"
          >
            Budget
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive, isPending }) => isTabActive(isActive)}
            to="/"
          >
            Report
          </NavLink>
        </li>
      </ul>

      <div className="header-right">
        <button id="header-btn" onClick={toggleTheme}>
          {theme === "light" && <div id="toggle-circle"></div>}
          <span id="toggle-text">{theme === "light" ? "🌚" : "☀️"}</span>
          {theme === "dark" && <div id="toggle-circle"></div>}
        </button>
        <button id="header-btn" onClick={toggleLayout}>
          {layout === "tab" && <div id="toggle-circle"></div>}
          <span id="toggle-text">{layout === "tab" ? "◼️" : "◻️"}</span>
          {layout === "tile" && <div id="toggle-circle"></div>}
        </button>
      </div>
    </div>
  );
};

export default Header;
