import { JSX, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../context/theme";

import Badge from "../../components/Badge";
import { TabButtons, TabContent } from "../../components/Tabs";
import { AnimatedComponent } from "../../components/Animations";

import getTechData from "./techData";
export interface RenderTechItemsProps {
  data: {
    id: number;
    name: string;
    icon: JSX.Element;
    description: string;
    category: string;
  }[];
  activeTab: string;
}

const techItemAnimationProps = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const RenderTechItems = ({ data, activeTab }: RenderTechItemsProps) => {
  return (
    <ul className="about__tech--list flex flex-wrap gap-1">
      {data
        .filter((item) => {
          if (activeTab === "all") {
            return item;
          } else if (item.category === activeTab) {
            return item;
          }
        })
        .map((item) => {
          const { id, icon, name, description } = item;
          return (
            <motion.li key={id} {...techItemAnimationProps}>
              <Badge icon={icon} label={name} tooltip={description} />
            </motion.li>
          );
        })}
    </ul>
  );
};

const AboutTechnologies = () => {
  const [activeTab, setActiveTab] = useState("all");
  const { theme } = useTheme();

  const techData = getTechData(theme);

  return (
    <section className="about__tech page__section">
      <h3 className="page__subtitle">
        I use a variety of technologies and tools to build projects, including
        but not limited to:
      </h3>

      <AnimatedComponent
        className="about__tech--content"
        trigger="whileInView"
        duration={1}
      >
        <TabButtons
          tabData={techData}
          setActiveTab={setActiveTab}
          activeTab={activeTab}
        />

        <TabContent
          tabData={techData}
          activeTab={activeTab}
          Component={RenderTechItems}
        />
      </AnimatedComponent>
    </section>
  );
};

export default AboutTechnologies;
