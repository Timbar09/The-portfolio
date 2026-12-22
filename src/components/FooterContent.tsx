import { useState } from "react";

import Logo from "./Logo";
import MyLink from "./MyLink";
import Tooltip from "./Tooltip";
import SocialLinkTree from "./SocialLinkTree";

import { IoLogoReact as ReactIcon } from "react-icons/io5";
import {
  TbBrandVite as ViteIcon,
  TbBrandVscode as VscodeIcon,
} from "react-icons/tb";
import {
  MdOutgoingMail as EmailOutIcon,
  MdOutlineMailOutline as EmailIcon,
} from "react-icons/md";
import {
  BiLogoSass as SassIcon,
  BiLogoTypescript as TypescriptIcon,
} from "react-icons/bi";

import { NAV_LINKS } from "./Navbar/navLinks";

const FooterContent = () => {
  const [isEmailHovered, setIsEmailHovered] = useState(false);

  const onEmailHover = () => setIsEmailHovered(true);
  const onEmailLeave = () => setIsEmailHovered(false);

  const tools = [
    {
      icon: <VscodeIcon />,
      name: {
        long: "Visual Studio Code - IDE",
        short: "VS Code",
      },
    },
    {
      icon: <ViteIcon />,
      name: {
        long: "Vite - Build Tool",
        short: "Vite",
      },
    },
    {
      icon: <ReactIcon />,
      name: {
        long: "React - UI Library",
        short: "React",
      },
    },
    {
      icon: <TypescriptIcon />,
      name: {
        long: "TypeScript - Typed JavaScript",
        short: "TypeScript",
      },
    },
    {
      icon: <SassIcon />,
      name: {
        long: "Sass - CSS Preprocessor",
        short: "Sass",
      },
    },
  ];

  const emailHoverCN = isEmailHovered ? " isHovered" : "";

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top py-3 flex flex-col flex_sm-row flex-jc-sb gap-2">
          <div className="footer__top--left footer__section">
            <Logo interactive={false} />

            <ul className="footer__list flex flex-col mt-1">
              <li className="footer__text m-0">Miles Mosweu</li>
              <li className="footer__text m-0">Full-Stack Web Developer</li>
              <li
                className={`footer__text footer__top--left__email relative m-0 flex flex-jc-c flex-ai-c${emailHoverCN}`}
                onMouseEnter={onEmailHover}
                onMouseLeave={onEmailLeave}
              >
                <span className="footer__top--left__email--icon grid">
                  {isEmailHovered ? <EmailOutIcon /> : <EmailIcon />}
                </span>

                <a
                  href="mailto:steelmontsho@gmail.com"
                  className="link link__default"
                >
                  steelmontsho@gmail.com
                </a>

                <Tooltip isLink>Send me an email</Tooltip>
              </li>
            </ul>
          </div>

          <div className="footer__top--center footer__section">
            <h2 className="footer__top--title">General</h2>

            <ul className="footer__list flex flex-col mt-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id} className="footer__link--item relative">
                  <MyLink text={link.name} path={link.path} showIcon={false} />

                  <Tooltip isLink>Go to {link.name} page</Tooltip>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__top--right footer__section">
            <h2 className="footer__top--title">Social Links</h2>

            <div className="footer__top--socialLinks flex flex-jc-c flex_sm-jc-fe mt-1">
              <SocialLinkTree expandable={false} />
            </div>
          </div>
        </div>

        <div className="footer__bottom py-2 flex flex-col flex_sm-row flex-ai-c flex-jc-c flex_sm-jc-sb gap-1">
          <div className="footer__bottom--left footer__section flex flex-ai-c gap-1">
            <p className="footer__text m-0">
              &copy; {new Date().getFullYear()} Miles Mosweu
            </p>
            | <p className="footer__text m-0">Some Rights Reserved</p>
          </div>

          <div className="footer__bottom--right footer__section">
            <div className="footer__text flex gap-1 m-0">
              Built with:{" "}
              <ul className="flex-inline flex-ai-c gap-1">
                {tools.map(({ name, icon }, index) => (
                  <li
                    key={index}
                    className="relative"
                    aria-label={name.long}
                    role="img"
                  >
                    {icon}

                    <Tooltip>{name.short}</Tooltip>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterContent;
