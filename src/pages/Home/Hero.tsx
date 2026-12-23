import Button from "../../components/Button";
import Tooltip from "../../components/Tooltip";
import SocialLinkTree from "../../components/SocialLinkTree";
import PageBackgroundImage from "../../components/PageBackgroundImage";
import Paragraph from "../../components/Paragraph";

import darkBgImg from "../../assets/images/hero-bg-dark.webp";
import lightBgImg from "../../assets/images/hero-bg-light.webp";

const Hero = () => {
  const hi = "Hi, I'm ";

  return (
    <section className="home__hero">
      <div className="container relative flex flex-col flex-jc-c gap-3">
        <PageBackgroundImage images={{ light: lightBgImg, dark: darkBgImg }} />

        <div className="home__hero--group">
          <h1 className="home__hero--title">
            <span className="title__greeting">
              {hi} <span className="title__name">Miles</span>. I am a
            </span>
            Software <br /> Developer
          </h1>
        </div>

        <div className="home__hero--group">
          <Paragraph className="home__hero--description" size="lg">
            I craft unique, functional and modern websites that captivate and
            invite engagement.
          </Paragraph>
        </div>

        <div className="home__hero--buttons home__hero--group flex flex-wrap flex-jc-c flex-ai-c flex_md-jc-fs flex-wrap gap-2">
          <div className="home__hero--button">
            <Button text="View Portfolio" path="/portfolio" />
            <Tooltip isLink>Check out my projects</Tooltip>
          </div>

          <div className="home__hero--button">
            <Button variant="tertiary" text="More About Me" path="/about" />
            {<Tooltip isLink>Learn more about me</Tooltip>}
          </div>
        </div>

        <div className="home__hero--group flex flex-jc-c flex_md-jc-fs">
          <SocialLinkTree />
        </div>
      </div>
    </section>
  );
};

export default Hero;
