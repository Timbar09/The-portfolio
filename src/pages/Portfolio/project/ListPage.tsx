import MetaTags from "../../../components/MetaTags";
import {
  AnimatedComponent,
  PageTransition,
} from "../../../components/Animations";
import { PageTitle, PageSubtitle } from "../../PageTitles";
import ProjectList from "./List";

const ListPage = () => {
  return (
    <PageTransition>
      <MetaTags page="portfolio" />

      <main id="portfolio" className="portfolio__page page">
        <div className="container">
          <header className="project__section--header">
            <PageTitle firstWord="All" secondWord="Projects" />
            <PageSubtitle text="Explore all of the projects I've built." />
          </header>

          <AnimatedComponent className="relative" delay={1.25}>
            <ProjectList showAll />
          </AnimatedComponent>
        </div>
      </main>
    </PageTransition>
  );
};

export default ListPage;
