import placeHolderLogo from "../../../assets/images/projects/project-logo-placeholder.jpg";
import consoleHubBgImage from "../../../assets/images/projects/consolehub.png";
import consoleHubLogoImage from "../../../assets/images/projects/consolehub-logo.png";
import budgettrailBgImage from "../../../assets/images/projects/budgettrail.png";
import budgettrailLogoImage from "../../../assets/images/projects/budgettrail-logo.png";
import spacetravelershubBgImage from "../../../assets/images/projects/spacetravelershub.png";
import spacetravelershubLogoImage from "../../../assets/images/projects/spacetravelershub-logo.png";
import blogisterBgImage from "../../../assets/images/projects/blogister.png";
import blogisterLogoImage from "../../../assets/images/projects/blogister-logo.png";
import conferenceBgImage from "../../../assets/images/projects/conference.png";
import conferenceLogoImage from "../../../assets/images/projects/conference-logo.png";

interface ProjectImages {
  bgImages: string[];
  logo: string;
}

const projectImages: Record<string, ProjectImages> = {
  dummy: {
    bgImages: [placeHolderLogo, placeHolderLogo],
    logo: placeHolderLogo,
  },
  consolehub: {
    bgImages: [consoleHubBgImage, consoleHubBgImage],
    logo: consoleHubLogoImage,
  },
  budgettrail: {
    bgImages: [budgettrailBgImage, budgettrailBgImage],
    logo: budgettrailLogoImage,
  },
  spacetravelershub: {
    bgImages: [spacetravelershubBgImage, spacetravelershubBgImage],
    logo: spacetravelershubLogoImage,
  },
  blogister: {
    bgImages: [blogisterBgImage, blogisterBgImage],
    logo: blogisterLogoImage,
  },
  conference: {
    bgImages: [conferenceBgImage, conferenceBgImage],
    logo: conferenceLogoImage,
  },
  todoapp: {
    bgImages: [placeHolderLogo, placeHolderLogo],
    logo: placeHolderLogo,
  },
  awesomebooks: {
    bgImages: [placeHolderLogo, placeHolderLogo],
    logo: placeHolderLogo,
  },
};

export default projectImages;
