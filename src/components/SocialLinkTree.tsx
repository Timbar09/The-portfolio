import Tooltip from "./Tooltip";

import { FaGithub as GithubIcon } from "react-icons/fa";
import { FaLinkedin as LinkedInIcon } from "react-icons/fa";
import { FaXTwitter as XIcon } from "react-icons/fa6";
import { FaCodepen as CodePenIcon } from "react-icons/fa";

import { REF } from "./MyLink";

const socialLinks = [
  {
    name: "GitHub",
    url: `https://github.com/Timbar09${REF}`,
    icon: <GithubIcon />,
    tooltip: "Take a look at my GitHub repositories",
  },
  {
    name: "LinkedIn",
    url: `https://www.linkedin.com/in/miles-mosweu09${REF}`,
    icon: <LinkedInIcon />,
    tooltip: "Connect with me on LinkedIn",
  },
  {
    name: "X",
    url: `https://x.com/Milez09${REF}`,
    icon: <XIcon />,
    tooltip: "Follow me on X",
  },
  {
    name: "CodePen",
    url: `https://codepen.io/Timbar09${REF}`,
    icon: <CodePenIcon />,
    tooltip: "Explore my CodePen projects",
  },
];

interface SocialLinkTreeProps {
  expandable?: boolean;
}

const SocialLinkTree = ({ expandable = true }: SocialLinkTreeProps) => {
  const expandableCN = expandable ? " social__list--expandable" : "";

  return (
    <ul className={`social__list${expandableCN} flex gap-2 py-1`}>
      {socialLinks.map(({ name, url, icon, tooltip }, index) => (
        <li key={index} className="social__item">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="social__item--link grid"
          >
            {icon}
            <span className="social__item--name">{name}</span>
          </a>

          <Tooltip isLink>{tooltip}</Tooltip>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinkTree;
