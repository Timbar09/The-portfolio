import { useCallback, useMemo, useState, type ReactNode } from "react";

import { MenuContext } from "./MenuContext";

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((isOpen) => !isOpen);
  }, []);

  const value = useMemo(
    () => ({ isMenuOpen, toggleMenu }),
    [isMenuOpen, toggleMenu],
  );

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
};
