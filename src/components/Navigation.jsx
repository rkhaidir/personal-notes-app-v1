import { Link } from "react-router-dom";
import { getAccessToken } from "../utils/network-data";
import { FiLogOut, FiMoon, FiSun } from "react-icons/fi";
import { J, validateProps } from "../utils/validation";
import React from "react";
import ThemeContext from "../contexts/ThemeContext";
import LocaleContext from "../contexts/LocaleContext";
import { MdGTranslate } from "react-icons/md";

const navigationPropsSchema = J.object({
  logout: J.func().required(),
  name: J.string(),
});

function Navigation(props) {
  const { logout, name } = validateProps(
    navigationPropsSchema,
    props,
    "Navigation"
  );
  const { theme, toggleTheme } = React.useContext(ThemeContext);
  const { locale, toggleLocale } = React.useContext(LocaleContext);

  const accessToken = getAccessToken();
  return (
    <>
      <h1>
        <Link to="/">{locale === "id" ? "Aplikasi Catatan" : "Notes App"}</Link>
      </h1>
      {accessToken && (
        <nav className="navigation">
          <ul>
            <li>
              <Link to="/archive">{locale === "id" ? "Arsip" : "Archive"}</Link>
            </li>
          </ul>
        </nav>
      )}
      <button className="toggle-locale" onClick={toggleLocale}>
        <MdGTranslate />
      </button>
      <button className="toggle-theme" onClick={toggleTheme}>
        {theme === "light" ? <FiMoon /> : <FiSun />}
      </button>
      {accessToken ? (
        <button className="button-logout" type="button" onClick={logout}>
          {name}
          <FiLogOut />
        </button>
      ) : null}
    </>
  );
}

export default Navigation;
