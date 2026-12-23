import {
  useState,
  type CSSProperties,
  type Dispatch,
  type SetStateAction,
} from "react";
import { GitHubCalendar, type Year } from "react-github-calendar";

import { useTheme } from "../../context/theme";

import { AnimatedComponent } from "../../components/Animations";
import { PageSubtitle } from "../PageTitles";
import Tooltip from "../../components/Tooltip";

import { GITHUB_COLORS } from "./homeUtils";

interface YearButtonItemProps {
  year: number;
  isLastYear: boolean;
  currentYear: number;
  selectedYear: Year;
  setSelectedYear: Dispatch<SetStateAction<Year>>;
}

const YearButtonItem = ({
  year,
  isLastYear,
  currentYear,
  selectedYear,
  setSelectedYear,
}: YearButtonItemProps) => {
  const isActive =
    selectedYear === year || (isLastYear && year === currentYear);

  const alreadySelectedMessage = `You're already viewing ${year} contributions.`;
  const viewContributionsMessage = `View contributions for ${year}.`;
  const tooltipMessage = isActive
    ? alreadySelectedMessage
    : viewContributionsMessage;

  return (
    <li
      key={year}
      className="home__github-contribution--year__list--item relative"
    >
      <button
        className={`home__github-contribution--year__list--item__button button${
          isActive ? " active" : ""
        }`}
        onClick={() => setSelectedYear(year)}
      >
        {year}
      </button>

      <Tooltip>{tooltipMessage}</Tooltip>
    </li>
  );
};

const GitHubContribution = () => {
  const [selectedYear, setSelectedYear] = useState<Year>("last");
  const { theme: colorScheme } = useTheme();

  const isLastYear = selectedYear === "last";

  const currentYear = new Date().getFullYear();
  const startYear = currentYear - 4;
  const years = Array.from(
    { length: currentYear - startYear + 1 },
    (_, i) => startYear + i,
  );

  const styleVariables: CSSProperties & {
    "--bg-active": string;
    "--bg-hover": string;
  } = {
    "--bg-active": "#56D364",
    "--bg-hover": "hsla(127, 59%, 58%, 0.25)",
  };

  const { theme } = GITHUB_COLORS;

  return (
    <section className="home__github-contribution page__section">
      <div className="container">
        <PageSubtitle text="GitHub Contributions" isShort />

        <div className="home__github-contribution--grid flex flex-col gap-2">
          <AnimatedComponent
            animation="fadeInUp"
            trigger="whileInView"
            className="relative"
          >
            <GitHubCalendar
              username="Timbar09"
              colorScheme={colorScheme}
              theme={theme}
              year={selectedYear}
            />
          </AnimatedComponent>

          <AnimatedComponent
            tag="ul"
            animation="enter"
            trigger="whileInView"
            className="home__github-contribution--year__list flex flex-jc-c flex_lg-jc-fs gap-1 flex-wrap"
            aria-label="GitHub contribution years"
            style={styleVariables}
          >
            {years.map((year) => (
              <YearButtonItem
                key={year}
                year={year}
                isLastYear={isLastYear}
                currentYear={currentYear}
                selectedYear={selectedYear}
                setSelectedYear={setSelectedYear}
              />
            ))}
          </AnimatedComponent>
        </div>
      </div>
    </section>
  );
};

export default GitHubContribution;
