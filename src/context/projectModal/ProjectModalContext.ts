import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";

export interface Project {
  title: string;
  description: {
    brief: string;
    overview: string;
    problem: string;
    features: string[];
    summary: string;
  };
  imagesFile: string;
  tech: string[];
  live: string | null;
  code: string;
  featured: boolean;
}

export interface ProjectModalContextValue {
  isProjectModalOpen: boolean;
  toggleProjectModal: () => void;
  selectedProject: Project;
  setSelectedProject: Dispatch<SetStateAction<Project>>;
}

export const ProjectModalContext = createContext<
  ProjectModalContextValue | undefined
>(undefined);

export const useProjectModal = () => {
  const context = useContext(ProjectModalContext);

  if (!context) {
    throw new Error(
      "useProjectModal must be used within a ProjectModalProvider",
    );
  }

  return context;
};
