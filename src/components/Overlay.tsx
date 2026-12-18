import { useMenu } from "../context/menu";
import { useProjectModal } from "../context/projectModal";
import { motion, type Variants } from "framer-motion";
import { useMediaQuery } from "../hooks/useMediaQuery";

const Overlay = () => {
  const { isMenuOpen, toggleMenu } = useMenu();
  const { isProjectModalOpen, toggleProjectModal } = useProjectModal();
  const isMobile = useMediaQuery({ breakpoint: "sm", direction: "down" });

  const overlayVariants: Variants = {
    open: { opacity: 1, visibility: "visible" },
    closed: {
      opacity: 0,
      transitionEnd: { visibility: "hidden" },
      transition: { delay: 0.2 },
    },
  };

  const isMobileOrModalOpen = isMobile || isProjectModalOpen;

  const isOverlayActivated = isMenuOpen || isProjectModalOpen;

  return (
    <>
      {isMobileOrModalOpen && (
        <motion.div
          className="overlay"
          style={{
            zIndex:
              isMobile && isProjectModalOpen ? 1001 : isMobile ? 999 : 1005,
          }}
          onClick={isMenuOpen ? toggleMenu : toggleProjectModal}
          initial="closed"
          animate={isOverlayActivated ? "open" : "closed"}
          variants={overlayVariants}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      )}
    </>
  );
};

export default Overlay;
