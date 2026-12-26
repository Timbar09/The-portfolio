import Button from "../../components/Button";
import MetaTags from "../../components/MetaTags";
import ProjectList from "./project/List";
import { PageTitle, PageSubtitle } from "../PageTitles";
import { AnimatedComponent, PageTransition } from "../../components/Animations";

const Portfolio = () => {
  return (
    <PageTransition>
      <MetaTags page="portfolio" />

      <main id="portfolio" className="portfolio__page page">
        <div className="container">
          <header className="project__section--header">
            <PageTitle firstWord="My" secondWord="Portfolio" />

            <PageSubtitle
              text="I've built a number projects. Here is a few that I'm particularly proud of. Feel free to explore or
                contribute. If you have an idea or want to collaborate, let's link up."
              linkData={{
                text: "let's link up",
                path: "/contact",
                tooltip: "Go to contact page",
              }}
            />
          </header>

          <AnimatedComponent className="relative" delay={1.25}>
            <ProjectList />
          </AnimatedComponent>

          <div className="flex flex-jc-c flex_md-jc-fe mt-2">
            <AnimatedComponent className="text-center" delay={1.5}>
              <Button text="View All Projects" path="/portfolio/projects" />
            </AnimatedComponent>
          </div>
        </div>
      </main>
    </PageTransition>
  );
};

export default Portfolio;
