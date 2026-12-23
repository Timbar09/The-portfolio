/**
 * Paragraph component for rendering text with different sizes.
 * @param {React.ReactNode} children - The content of the paragraph.
 * @param {string} [className] - Optional additional class names for styling.
 * @param {"sm" | "md" | "lg"} [size="md"] - The size of the paragraph text.
 * @returns {JSX.Element} The rendered paragraph component.
 */

interface ParagraphProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  isHidden?: boolean;
}

const Paragraph = ({
  children,
  className = "",
  size = "md",
  isHidden = false,
}: ParagraphProps) => {
  return (
    <p className={`fs__${size} ${className}`} hidden={isHidden}>
      {children}
    </p>
  );
};

export default Paragraph;
