// import { useContext } from "react";
import { NavLink } from "react-router";
import { useMenu } from "../context/menu";

import { useMediaQuery } from "../hooks/useMediaQuery";

import Tooltip from "./Tooltip";

export interface LogoProps {
  className?: string;
  interactive?: boolean;
}

const Logo = ({ className = "", interactive = true }: LogoProps) => {
  const { closeMenu } = useMenu();
  const isMobile = useMediaQuery({ breakpoint: "sm", direction: "down" });

  const interactiveCN = interactive ? "" : " logo__notInteractive";

  return (
    <NavLink
      to="/"
      className={`logo${interactiveCN} ${className}`}
      aria-label="Go to homepage"
      onClick={isMobile ? closeMenu : undefined}
    >
      {({ isActive }) => (
        <span
          className={`logo__container ${isActive ? "" : "logo__container--inactive"}`}
        >
          <span className="logo__curly-brace logo__curly-brace--left">
            {"{"}
          </span>{" "}
          M<span className="logo__pop">I</span>
          LES{" "}
          <span className="logo__curly-brace logo__curly-brace--right">
            {"}"}
          </span>
          {isActive ? (
            <Tooltip styles={{ fontSize: "0.975rem", fontWeight: "300" }}>
              You are home
            </Tooltip>
          ) : (
            <Tooltip
              isLink
              styles={{
                fontSize: "0.975rem",
                fontWeight: "300",
              }}
            >
              Go to homepage
            </Tooltip>
          )}
        </span>
      )}
    </NavLink>
  );
};

export default Logo;
