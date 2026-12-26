import ProjectCard from "./Card";
import ProjectModal from "./Modal";

import ProjectData from "../../../data/projects.json";

interface ProjectListProps {
  showAll?: boolean;
}

const ProjectList = ({ showAll = false }: ProjectListProps) => {
  const data = showAll
    ? ProjectData
    : ProjectData.filter((project) => project.featured);

  const featuredOrAllCN = showAll ? "__all" : "__featured",
    className = ` portfolio__project--list${featuredOrAllCN}`;

  return (
    <>
      <ul className={`portfolio__project--list${className} grid`}>
        {data.map((project, index) => {
          return (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              expanded={showAll}
            />
          );
        })}

        <ProjectModal />
      </ul>
    </>
  );
};

export default ProjectList;
