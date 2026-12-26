import { Link as SmoothScrollLink } from "react-scroll";
import { NavLink } from "react-router";
import type { ButtonProps } from "./Button";

import { FaArrowRightLong as ArrowIcon } from "react-icons/fa6";
import { MdOutlineArrowOutward as ExternalLinkIcon } from "react-icons/md";

export const BASE_URL = "milesmosweu.netlify.app";
export const REF = `?ref/=${BASE_URL}`;

const LinkGoesToExternalSite = ({ props }: { props: ButtonProps }) => {
  const isIconOnRight = props.iconPosition?.toLowerCase() === "right";
  const iconPositionCN = isIconOnRight ? " " : " flex-row-reverse ";

  return (
    <a
      href={props.path + REF}
      className={props.className}
      title={props.title ? props.title : undefined}
      target="_blank"
      onClick={props.onClick ? props.onClick : undefined}
      onBlur={props.onBlur ? props.onBlur : undefined}
      rel="noopener"
    >
      <span className={`flex${iconPositionCN}flex-jc-c flex-ai-c gap-1`}>
        {props.text}

        {props.showIcon && (
          <span className="button__icon grid-inline">
            {props.icon || <ExternalLinkIcon />}
          </span>
        )}
      </span>
    </a>
  );
};

const LinkGoesToInternalPage = ({ props }: { props: ButtonProps }) => {
  const isIconOnRight = props.iconPosition?.toLowerCase() === "right";
  const iconPositionCN = isIconOnRight ? " " : " flex-row-reverse ";

  return (
    <NavLink
      to={props.path ? props.path : "/"}
      className={props.className ? props.className : undefined}
      title={props.title ? props.title : undefined}
      onClick={props.onClick ? props.onClick : undefined}
      onBlur={props.onBlur ? props.onBlur : undefined}
    >
      <span className={`flex${iconPositionCN}flex-jc-c flex-ai-c gap-1`}>
        {props.text}

        {props.showIcon && (
          <span className="button__icon grid">
            {props.icon || <ArrowIcon />}
          </span>
        )}
      </span>
    </NavLink>
  );
};

const LinkGoesToPageSection = ({
  props,
}: {
  props: ButtonProps & { path: string };
}) => {
  const isIconOnRight = props.iconPosition?.toLowerCase() === "right";
  const iconPositionCN = isIconOnRight ? " " : " flex-row-reverse ";

  return (
    <SmoothScrollLink
      onClick={props.onClick ? () => props.onClick?.() : undefined}
      className={props.className}
      title={props.title ?? undefined}
      to={props.path}
      spy={true}
      smooth={true}
      offset={-100}
      duration={500}
      onBlur={props.onBlur ? () => props.onBlur?.() : undefined}
    >
      <span className={`flex${iconPositionCN}flex-jc-c flex-ai-c gap-1`}>
        {props.text}

        {props.showIcon && (
          <span className="button__icon grid">
            {props.icon || <ArrowIcon />}
          </span>
        )}
      </span>
    </SmoothScrollLink>
  );
};

/** A link that opens an external site in a new tab.
 *
 * @param {string} text - The text to display for the link.
 * @param {string} path - The URL to link to.
 * @param {string} [variant=default] - The variant of the link (default or highlighted).
 * @param {boolean} [hasIcon=true] - Whether to display an icon next to the link text.
 *
 * @returns {JSX.Element} A link that opens an external site in a new tab.
 */

const MyLink = ({
  variant = "default",
  className = `link link__${variant}`,
  text = "Hi, I'm a link!",
  path = "#",
  icon = null,
  showIcon = true,
  iconPosition = "right",
  onClick = null,
  title = null,
  onBlur = null,
}: ButtonProps) => {
  const props = {
    variant,
    className,
    text,
    path,
    icon,
    showIcon,
    iconPosition,
    onClick,
    title,
    onBlur,
  };

  const targetPath = props.path;

  if (
    !targetPath ||
    typeof targetPath !== "string" ||
    targetPath.trim() === ""
  ) {
    throw new Error(
      "The 'path' prop is required and must be a non-empty string.",
    );
  }

  const goesToExternalSite =
    targetPath.startsWith("http") ||
    targetPath.startsWith("https") ||
    targetPath.startsWith("www");
  const goesToExternalPage = targetPath.startsWith("/");
  const goesToPageSection = targetPath.startsWith("#");

  const goesOutsideCurrentPage = goesToExternalSite || goesToExternalPage;

  let link;

  if (goesOutsideCurrentPage) {
    if (goesToExternalSite) {
      link = <LinkGoesToExternalSite props={props} />;
    } else {
      link = <LinkGoesToInternalPage props={props} />;
    }
  } else if (goesToPageSection) {
    link = <LinkGoesToPageSection props={{ ...props, path: targetPath }} />;
  }

  return link;
};

export default MyLink;
