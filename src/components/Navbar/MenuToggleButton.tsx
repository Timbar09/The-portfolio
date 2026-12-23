import { useMenu } from "../../context/menu";

const MenuToggleButton = () => {
  const { toggleMenu } = useMenu();

  return (
    <div className="nav__menu-toggle--wrap py-2">
      <button
        type="button"
        onClick={toggleMenu}
        className="nav__menu-toggle flex flex-col fle-jc-c flex-ai-c"
      >
        <span className="nav__menu-toggle--stroke nav__menu-toggle--stroke-top" />
        <span className="nav__menu-toggle--stroke nav__menu-toggle--stroke-mid" />
        <span className="nav__menu-toggle--stroke nav__menu-toggle--stroke-bottom" />
      </button>
    </div>
  );
};

export default MenuToggleButton;
