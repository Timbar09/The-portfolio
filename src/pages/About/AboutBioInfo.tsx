import { useState } from "react";
import quotes from "../../data/quotes.json";

import Button from "../../components/Button";
import Tooltip from "../../components/Tooltip";
import Paragraph from "../../components/Paragraph";
import SocialLinkTree from "../../components/SocialLinkTree";
import { AnimatedComponent } from "../../components/Animations";

import { IoMdDownload as DownloadIcon } from "react-icons/io";
import { BiSolidQuoteLeft as OpenQuotationIcon } from "react-icons/bi";
import { BiSolidQuoteRight as CloseQuotationIcon } from "react-icons/bi";
import { MdOutlineRefresh as RefreshIcon } from "react-icons/md";

import { displayQuote } from "./aboutUtils";

import bioImage from "../../assets/images/miles_processed.png";

const BASE_CN = "about__bio--info";

const AboutBioInfo = () => {
  const [quote, setQuote] = useState(quotes[0]);

  const fetchQuote = () => displayQuote(quotes, setQuote);

  const handleMouseEnter = () => {
    const isNotTouchDevice = window.matchMedia("(hover: hover)").matches;
    if (isNotTouchDevice) {
      fetchQuote();
    }
  };

  const baseContactCN = `${BASE_CN}__contact`;

  const baseLink = "https://docs.google.com/document/d/",
    resumeLink = `${baseLink}1rOU5wqF-9cZJrHmSSsP3YFXvpCAB7M-cY_R3njqn6Vs/view?usp=sharing`,
    resumeDownloadLink = `${baseLink}1rOU5wqF-9cZJrHmSSsP3YFXvpCAB7M-cY_R3njqn6Vs/export?format=pdf`;

  return (
    <AnimatedComponent
      className={`${BASE_CN} grid`}
      animation="fadeInLeft"
      duration={1}
      delay={1.25}
    >
      <div className={`${BASE_CN}__container`} onMouseEnter={handleMouseEnter}>
        <div className={`${BASE_CN}__image`}>
          <img
            src={bioImage}
            alt="Miles Mosweu"
            className="about__bio--image"
          />

          <div className={baseContactCN}>
            <div
              className={`${baseContactCN}--content p-2 flex flex-col flex-jc-sb gap-1`}
            >
              <div>
                <Paragraph className={`${baseContactCN}--name`} size="xl">
                  Miles Mosweu
                </Paragraph>
                <Paragraph className={`${baseContactCN}--title mt-1`}>
                  Full Stack Developer
                </Paragraph>

                <div className={`${baseContactCN}--socials grid grid-pi-c`}>
                  <SocialLinkTree />
                </div>
              </div>

              <div className={`${baseContactCN}--quote p-2`}>
                <blockquote>{`"${quote.content}"`}</blockquote>
                <cite>&mdash; {quote.author}</cite>

                <OpenQuotationIcon className="quotation quotation__open" />
                <CloseQuotationIcon className="quotation quotation__close" />

                <button
                  className={`${baseContactCN}--quote__button`}
                  onClick={fetchQuote}
                  title="Refresh quote"
                >
                  <RefreshIcon />
                </button>
              </div>
            </div>
          </div>
        </div>

        <AnimatedComponent
          animation="fadeInDown"
          delay={2}
          className={`${BASE_CN}__button--list flex gap-2 relative`}
        >
          <div className={`${BASE_CN}__button`}>
            <Button text="View Resume" variant="secondary" path={resumeLink} />
            <Tooltip isLink>View my Resume on Google Docs</Tooltip>
          </div>

          <div className={`${BASE_CN}__button`}>
            <Button
              text=""
              variant="tertiary"
              path={resumeDownloadLink}
              icon={<DownloadIcon />}
            />

            <Tooltip isLink>Download my Resume as PDF</Tooltip>
          </div>
        </AnimatedComponent>
      </div>
    </AnimatedComponent>
  );
};

export default AboutBioInfo;
