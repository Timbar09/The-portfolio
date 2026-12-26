import { useRef, useState, type KeyboardEvent } from "react";
import { useProjectModal } from "../../../context/projectModal";
import type { Project } from "../../../context/projectModal/ProjectModalContext";

import Badge from "../../../components/Badge";
import Button from "../../../components/Button";
import Tooltip from "../../../components/Tooltip";
import TechItem from "../TechItem";
import Paragraph from "../../../components/Paragraph";

import { IoSearch as ViewMoreIcon } from "react-icons/io5";

import imagesObj from "./images";

const BASE_CN = "portfolio__project--card";

interface ProjectCardData extends Project {
  stackType: string;
}

interface ProjectCardTopProps {
  project: ProjectCardData;
  logo: string;
  isActive: boolean;
}

interface ProjectCardBottomProps {
  project: ProjectCardData;
  isActive: boolean;
  isHovered: boolean;
}

interface ProjectCardProps {
  project: ProjectCardData;
  index: number;
  expanded?: boolean;
}

const ProjectCard = ({
  project,
  index,
  expanded = false,
}: ProjectCardProps) => {
  const { toggleProjectModal, setSelectedProject } = useProjectModal();
  const timeoutRef = useRef<number | null>(null);
  const [activeCard, setActiveCard] = useState(-1);
  const logo = imagesObj[project.imagesFile].logo;
  const isHovered = activeCard === index;
  const isActive = isHovered || expanded;

  const handleMouseEnter = (index: number, expanded: boolean): void => {
    if (expanded) {
      setActiveCard(index);
      return;
    }

    timeoutRef.current = window.setTimeout(() => {
      setActiveCard(index);
    }, 1500);
  };

  const handleMouseLeave = (): void => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveCard(-1);
  };

  const handleFocus = (index: number): void => {
    setActiveCard(index);
  };

  const handleTouch = (index: number): void => {
    // When on touch devices, toggle card active state on tap
    setActiveCard((prevIndex) => (prevIndex === index ? -1 : index));
  };

  const handleShiftTab = (e: KeyboardEvent<HTMLLIElement>): void => {
    // Standard reverse tabbing
    if (e.key === "Tab" && e.shiftKey) {
      setActiveCard(-1);
    }
    // Mac VoiceOver (Control+Option+Shift+Tab)
    if (
      e.key === "Tab" &&
      ((e.ctrlKey && e.altKey && e.shiftKey) || (e.metaKey && e.shiftKey))
    ) {
      setActiveCard(-1);
    }
    // Some browsers/extensions
    if (e.key === "Tab" && (e.altKey || e.ctrlKey)) {
      setActiveCard(-1);
    }
  };

  const expandedCN = expanded ? "expanded" : "";

  return (
    <li
      key={index}
      className={`${BASE_CN} ${isActive ? "active" : ""} ${expandedCN}`}
      onMouseEnter={() => handleMouseEnter(index, expanded)}
      onMouseLeave={handleMouseLeave}
      onFocus={() => handleFocus(index)}
      onTouchStart={() => handleTouch(index)}
      onKeyDown={handleShiftTab}
      aria-label={project.title}
    >
      {!expanded && <ProjectCardDummy />}

      <div className={`${BASE_CN}__container flex flex-col`} tabIndex={0}>
        <ProjectCardTop project={project} logo={logo} isActive={isActive} />

        <div className="portfolio__project--card__cta">
          {isActive ? (
            <span className="relative grid">
              <Button
                text="View more"
                icon={<ViewMoreIcon />}
                onClick={() => {
                  setSelectedProject(project);
                  toggleProjectModal();
                }}
                onBlur={() => setActiveCard(-1)}
              />

              <Tooltip>View this project in more detail</Tooltip>
            </span>
          ) : (
            <Badge label={project.stackType.toUpperCase()} />
          )}
        </div>

        <ProjectCardBottom
          project={project}
          isActive={isActive}
          isHovered={isHovered}
        />
      </div>
    </li>
  );
};

const ProjectCardDummy = () => {
  return (
    <div className="portfolio__project--card__dummy flex flex-col" inert>
      <div className="portfolio__project--card__top flex ai-s gap-2">
        <div className="portfolio__project--card__logo grid">
          <span className="portfolio__project--card__logo--image"></span>
        </div>

        <div className="portfolio__project--title">&nbsp;</div>
      </div>
    </div>
  );
};

const ProjectCardTop = ({ project, logo, isActive }: ProjectCardTopProps) => {
  return (
    <div className="portfolio__project--top flex ai-s gap-2">
      <div className="portfolio__project--card__logo grid relative">
        <img
          src={logo}
          alt={project.title}
          className="portfolio__project--card__logo--image"
        />
      </div>

      <div className="portfolio__project--card__title flex flex-col">
        <h3 className="portfolio__project--card__title--text fs__lg">
          {project.title}
        </h3>

        {isActive && (
          <span className="portfolio__project--card__badge grid">
            <Badge label={project.stackType.toUpperCase()} />
          </span>
        )}
      </div>
    </div>
  );
};

const ProjectCardBottom = ({
  project,
  isActive,
  isHovered,
}: ProjectCardBottomProps) => {
  return (
    <div
      className="portfolio__project--card__bottom flex flex-col"
      inert={!isActive}
    >
      <div className="portfolio__project--card__description--container grid">
        <Paragraph
          className="portfolio__project--card__description my-0"
          isHidden={!isActive}
        >
          {project.description.brief}
        </Paragraph>
      </div>

      <div
        className="portfolio__project--card__tech grid relative"
        inert={!isActive}
      >
        <ul className="portfolio__project--card__tech--list relative flex gap-1">
          {project.tech.slice(0, 3).map((item, index) => (
            <TechItem key={index} item={item} isCardHovered={isHovered} />
          ))}
        </ul>

        <Tooltip>The main technologies used in this project</Tooltip>
      </div>
    </div>
  );
};

export default ProjectCard;
