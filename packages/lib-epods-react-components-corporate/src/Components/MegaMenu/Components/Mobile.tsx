import React, { useState } from 'react';
import MegaMenuItem from './MegaMenuItem';
import MegaMenuBackButton from './MegaMenuBackButton';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { menuContainerStyle, headerMobileStyling } from '../styles';
import type { TMegaMenuItem } from '../types';

type Props = {
  items: TMegaMenuItem[];
  heading?: React.ReactNode;
  onRootBackClick?: () => void;
  headingContainerClassname?: string;
};

const MobileMegaMenu: React.FC<Props> = ({ items, heading, onRootBackClick, headingContainerClassname }) => {
  const [css] = useStyletron();
  const defaultMenuStyling = css(menuContainerStyle);
  const headerMobileStyles = css({ ...headerMobileStyling });

  const [path, setPath] = useState<TMegaMenuItem[][]>([items]);
  const [parents, setParents] = useState<TMegaMenuItem[]>([]);

  const currentLevel = path[path.length - 1];
  const currentParent = parents[parents.length - 1];

  const handleItemClick = (item: TMegaMenuItem) => {
    const { subItems } = item;
    if (!subItems) return;

    setPath((prev) => [...prev, subItems]);
    setParents((prev) => [...prev, item]);
  };

  const handleBack = () => {
    if (path.length > 1) {
      setPath((prev) => prev.slice(0, -1));
      setParents((prev) => prev.slice(0, -1));
    } else {
      onRootBackClick?.();
    }
  };

  return (
    <div>
      {heading && (
        <div className={headingContainerClassname}>
          <div className={`${headerMobileStyles}`}>{heading}</div>
        </div>
      )}
      <MegaMenuBackButton id="back" label={path.length === 1 ? 'Back' : currentParent?.label} onClick={handleBack} />
      <ul className={`${defaultMenuStyling}`}>
        {currentLevel.map((item) => (
          <MegaMenuItem
            key={item.id}
            id={item.id}
            label={item.label}
            onClick={() => handleItemClick(item)}
            hasSubItems={!!item?.subItems?.length}
            link={!item?.subItems?.length ? item.link : undefined}
          />
        ))}
      </ul>
    </div>
  );
};

export default MobileMegaMenu;
