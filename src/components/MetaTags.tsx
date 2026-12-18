import { useEffect } from "react";
import { useLocation } from "react-router";

export interface MetaTagsProps {
  page?: "home" | "about" | "portfolio" | "contact";
}

const META_DATA = {
  home: {
    title: "Miles Mosweu | Software Developer",
    description:
      "Software developer based in Botswana. I create useful software that makes everyday tasks easier and more enjoyable.",
  },
  about: {
    title: "About Me | Miles Mosweu",
    description:
      "Learn more about me, my journey as a software developer, and how I can help bring your ideas to life with innovative solutions.",
  },
  portfolio: {
    title: "Portfolio | Miles Mosweu",
    description:
      "Explore a variety of projects I've built. Each highlighting my development, design, and problem-solving skills. Discover technologies I've used and the impact of my work.",
  },
  contact: {
    title: "Contact Me | Miles Mosweu",
    description:
      "Get in touch with me for collaborations, project inquiries, or just to say hello. I'm excited to connect and explore new opportunities together.",
  },
};

const changeTitle = (title: string) => {
  if (title) {
    document.title = title;
  }
};

const getEl = (tagName: string) => {
  return document.querySelector(tagName) as HTMLElement | null;
};

const changeDescription = (description: string) => {
  if (description) {
    let metaDesc = getEl('meta[name="description"]') as HTMLMetaElement | null;

    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;
  }
};

const changeCanonical = (canonical: string) => {
  if (canonical) {
    let link = getEl("link[rel='canonical']") as HTMLLinkElement | null;

    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }
};

/**
 * MetaTags component to manage the document head tags for different pages.
 * @param {Object} props - Component props.
 * @param {string} props.page - The current page identifier (e.g., 'home', 'about', 'portfolio', 'contact'). Defaults to 'home'.
 * @returns {null} - This component does not render any visible elements.
 */

const MetaTags = ({ page = "home" }: MetaTagsProps) => {
  const location = useLocation();
  const baseUrl = window.location.origin;
  const canonical = `${baseUrl}${location.pathname}`;
  const { title, description } = META_DATA[page] || META_DATA["home"];

  useEffect(() => {
    changeTitle(title);

    changeDescription(description);

    changeCanonical(canonical);
  }, [title, description, canonical]);

  return null;
};

export default MetaTags;
