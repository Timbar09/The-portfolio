import { useCallback, useEffect, useRef } from "react";
import { useMenu } from "../../context/menu";
import { useTheme } from "../../context/theme";
import { motion, useScroll } from "framer-motion";

import { useMediaQuery } from "../../hooks/useMediaQuery";

import Logo from "../Logo";
import NavList from "./NavList";
import Tooltip from "../Tooltip";
import MenuList from "./MenuList";
import ThemeToggle from "./ThemeToggle";
import MenuToggleButton from "./MenuToggleButton";

const hideShowNav = (nav: HTMLElement, lastScrollY: number): void => {
  if (window.scrollY > lastScrollY) {
    nav.classList.add("hidden");
  } else {
    nav.classList.remove("hidden");
  }
};

const navBackground = (nav: HTMLElement): void => {
  if (window.scrollY > 100) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
};

const Navbar = () => {
  const { isMenuOpen } = useMenu();
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();

  const isMobile = useMediaQuery({ breakpoint: "sm", direction: "down" });
  const lastScrollY = useRef<number>(0);

  const navAppearance = useCallback((): void => {
    const nav = document.querySelector<HTMLElement>(".nav");

    if (isMobile || !nav) return;

    hideShowNav(nav, lastScrollY.current);
    navBackground(nav);

    lastScrollY.current = window.scrollY;
  }, [isMobile]);

  useEffect(() => {
    window.addEventListener("scroll", navAppearance);

    return () => {
      window.removeEventListener("scroll", navAppearance);
    };
  }, [navAppearance]);

  return (
    <nav className={`nav ${isMobile && (isMenuOpen ? "open" : "closed")}`}>
      <div className="container relative flex flex-ai-c flex-jc-sb gap-1">
        <Logo />

        {isMobile && <MenuToggleButton />}

        {isMobile ? <MenuList /> : <NavList />}

        {!isMobile && (
          <div className="nav__theme-toggle--container">
            <ThemeToggle />

            <Tooltip>
              Switch to {theme === "light" ? "dark" : "light"} mode
            </Tooltip>
          </div>
        )}

        <motion.div
          style={{ scaleX: scrollYProgress, originX: 0 }}
          className="nav__scroll-progress"
        />
      </div>
    </nav>
  );
};

export default Navbar;
