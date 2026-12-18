import { useEffect, type ReactNode } from "react";

import { ThemeProvider } from "./theme";
import { MenuProvider, useMenu } from "./menu";
import { ProjectModalProvider, useProjectModal } from "./projectModal";

const BodyScrollLock = () => {
  const { isMenuOpen } = useMenu();
  const { isProjectModalOpen } = useProjectModal();

  useEffect(() => {
    document.body.style.overflow =
      isMenuOpen || isProjectModalOpen ? "hidden" : "auto";
  }, [isMenuOpen, isProjectModalOpen]);

  return null;
};

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <ThemeProvider>
    <MenuProvider>
      <ProjectModalProvider>
        <BodyScrollLock />
        {children}
      </ProjectModalProvider>
    </MenuProvider>
  </ThemeProvider>
);
