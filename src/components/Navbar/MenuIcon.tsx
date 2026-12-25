import OpenMenu from '../../utils/open-menu';
import CloseMenu from '../../utils/close-menu';
import type { Dispatch, SetStateAction } from 'react';

interface MenuIconProps {
  isMenuOpen: boolean;
  setIsMenuOpen: Dispatch<SetStateAction<boolean>>;
}

const MenuIcon = ({ isMenuOpen, setIsMenuOpen }: MenuIconProps) => (
  <button className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
    {isMenuOpen ? <CloseMenu /> : <OpenMenu />}
  </button>
);

export default MenuIcon;
