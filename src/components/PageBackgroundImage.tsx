import { useTheme } from "../context/theme";
import { motion } from "framer-motion";

export interface ImgProps {
  images: {
    light: string;
    dark: string;
  };
  className?: string;
  style?: React.CSSProperties;
}

const PageBackgroundImage = ({ images, className, style }: ImgProps) => {
  const { theme } = useTheme();

  const styles = {
    backgroundImage: `url(${theme === "light" ? images.light : images.dark})`,
    ...style,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 10, delay: 2 }}
      className={`page-background-image p-2 ${className}`}
      style={styles}
    />
  );
};

export default PageBackgroundImage;
