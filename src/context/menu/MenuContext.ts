import { createContext, useContext } from "react";

export interface MenuContextValue {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
}

export const MenuContext = createContext<MenuContextValue | undefined>(
  undefined,
);

export const useMenu = () => {
  const context = useContext(MenuContext);

  if (!context) {
    throw new Error("useMenu must be used within a MenuProvider");
  }

  return context;
};
