import { useCallback, useMemo, useState, type ReactNode } from "react";

import { MenuContext } from "./MenuContext";

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((isOpen) => !isOpen);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const value = useMemo(
    () => ({ isMenuOpen, toggleMenu, closeMenu }),
    [isMenuOpen, toggleMenu, closeMenu],
  );

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
};
