import { useEffect, useRef } from "react";
import { useProjectModal } from "../../../../context/projectModal";
import { motion, AnimatePresence } from "framer-motion";

import Text from "./Text";
import Images from "./Images";
import Header from "./Header";

import { trapFocus, modalAnimationProps } from "./utils";

import imagesObj from "../images";

const ProjectModal = () => {
  const modalRef = useRef<HTMLDivElement>(null);
  const { toggleProjectModal, selectedProject, isProjectModalOpen } =
    useProjectModal();

  const { bgImages } = imagesObj[selectedProject.imagesFile];

  useEffect(() => {
    return trapFocus(isProjectModalOpen, modalRef);
  }, [isProjectModalOpen]);

  return (
    <AnimatePresence>
      {isProjectModalOpen && (
        <motion.div
          ref={modalRef}
          className="project__modal p-2"
          {...modalAnimationProps}
        >
          <Header
            project={selectedProject}
            handleCloseButtonClick={toggleProjectModal}
          />

          <div className="project__modal--container flex flex-col">
            <div className="project__modal--body">
              <Images imageUrls={bgImages} />

              <Text project={selectedProject} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
