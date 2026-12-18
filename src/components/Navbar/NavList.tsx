import { NavLink } from "react-router";

import Tooltip from "../Tooltip";
import { NAV_LINKS } from "./navLinks";

const NavContent = () => {
  return (
    <ul className="nav__list flex flex-ai-c gap-1">
      {NAV_LINKS.map((link) => (
        <li key={link.id} className="nav__list--item">
          <NavLink
            className="nav__list--item__link relative py-1"
            to={link.path}
          >
            {({ isActive }) => (
              <>
                {link.name}
                {isActive ? (
                  <Tooltip>You are on this page</Tooltip>
                ) : (
                  <Tooltip isLink>Go to {link.name} page</Tooltip>
                )}
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default NavContent;
