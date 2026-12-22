import MyLink from "../../components/MyLink";
import { AnimatedComponent } from "../../components/Animations";

import { RiSpeakLine as CommsIcon } from "react-icons/ri";
import { MdOutlineHandshake as CollabIcon } from "react-icons/md";
import { LuTimer as TimeIcon } from "react-icons/lu";
import { LuPocketKnife as AdaptIcon } from "react-icons/lu";

import Tooltip from "../../components/Tooltip";
import { softSkills } from "./aboutUtils";
import { JSX } from "react";

const icons: Record<string, JSX.Element> = {
  communication: <CommsIcon />,
  collaboration: <CollabIcon />,
  "time management": <TimeIcon />,
  adaptability: <AdaptIcon />,
};

const AboutSoftSkills = () => {
  return (
    <section className="about__soft-skills page__section">
      <h3 className="page__subtitle">
        I have honed essential soft skills applicable to both life and the
        workplace, particularly during my time at{" "}
        <span className="page__subtitle--highlight">
          <MyLink
            text="Microverse"
            path="https://www.microverse.org/"
            variant="highlighted"
          />
          :
          <Tooltip isLink styles={{ fontSize: "0.5em" }}>
            Visit Microverse website
          </Tooltip>
        </span>
      </h3>

      <ul className="about__soft-skills--list grid grid-col grid-gap-2">
        {softSkills.map((skill, index) => (
          <AnimatedComponent
            key={skill.id}
            className="about__soft-skills--list__item p-2"
            tag="li"
            trigger="whileInView"
            duration={1.5}
            delay={index * 0.2}
          >
            <h4 className="flex flex-ai-c gap-1 page__text-3">
              {icons[skill.title.toLowerCase()]}
              {skill.title}
            </h4>

            <p className="page__text-2">{skill.description}</p>
          </AnimatedComponent>
        ))}
      </ul>
    </section>
  );
};

export default AboutSoftSkills;
