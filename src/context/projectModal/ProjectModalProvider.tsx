import { useCallback, useMemo, useState, type ReactNode } from "react";

import { ProjectModalContext, type Project } from "./ProjectModalContext";

const INITIAL_PROJECT: Project = {
  title: "Dummy Project Title",
  description: {
    brief: "This is a dummy project brief description.",
    overview: "This is a dummy project overview.",
    problem: "This is a dummy project problem statement.",
    features: ["This is a dummy project features text."],
    summary: "This is a dummy project summary text.",
  },
  imagesFile: "dummy",
  tech: ["HTML", "CSS", "JavaScript"],
  live: "https://github.com/Timbar09",
  code: "https://github.com/Timbar09",
};

export const ProjectModalProvider = ({ children }: { children: ReactNode }) => {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<Project>(INITIAL_PROJECT);

  const toggleProjectModal = useCallback(() => {
    setIsProjectModalOpen((isOpen) => !isOpen);
  }, []);

  const value = useMemo(
    () => ({
      isProjectModalOpen,
      toggleProjectModal,
      selectedProject,
      setSelectedProject,
    }),
    [isProjectModalOpen, toggleProjectModal, selectedProject],
  );

  return (
    <ProjectModalContext.Provider value={value}>
      {children}
    </ProjectModalContext.Provider>
  );
};
