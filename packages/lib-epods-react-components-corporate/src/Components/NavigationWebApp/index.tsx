import React, { useState, useRef, useEffect } from 'react';
import { useStyletron } from '../../Themes';
import { PrimaryPanel } from './primaryPanel';
import { SecondaryPanel } from './secondaryPanel';
import { NavigationPanelProps } from './types';
import { navigationPanelRootStyles, openCloseSecondaryPanel } from './styles';
import { convertToLinkedList } from './utils';
import { LinkedListItemType } from './types';
import { getParent } from './utils';
import { includes } from 'lodash';

export const NavigationWebApp = (props: NavigationPanelProps) => {
  const { className, theme, overlay, isExpanded, contract, navigation = [], ...rest } = props;
  const [css] = useStyletron();

  const linkedList: LinkedListItemType[] = convertToLinkedList(navigation);
  const [itemsInPrimary, setItemsInPrimary] = useState(linkedList.filter((item) => item.parent === ''));

  const [openSubmenu, setOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [isSubmenuLevelOne, setIsSubmenuLevelOne] = useState<boolean>(true);

  const handleItemClick = (item: LinkedListItemType) => {
    if (item.children && Array.isArray(item.children) && item.children.length > 0) {
      const children = linkedList.filter((linkedItem) => linkedItem.parent === item.id);
      setOpenSubmenu(children);
      setIsSubmenuLevelOne(!item.id.includes('.'));
    } else {
      setOpenSubmenu([]);
    }

    if (!item.id.includes('.'))
      setItemsInPrimary((previous) =>
        previous.map((i) => {
          return {
            ...i,
            isActive: i.id == item.id,
          };
        })
      );
    contract();
  };

  const handleBackClick = () => {
    const parentItemId = openSubmenu.length > 0 ? getParent(openSubmenu[0].id) : '';
    const grandparentItemId = openSubmenu.length > 0 ? getParent(parentItemId) : '';
    const parentFamilyItems = linkedList.filter((item) => item.parent === grandparentItemId);
    setOpenSubmenu(parentFamilyItems);
    setIsSubmenuLevelOne(!grandparentItemId.includes('.'));
  };

  // TO CLOSE SECONDARY PANEL WHEN CLICKING OUTSIDE
  const submenuRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (submenuRef.current && !submenuRef.current.contains(event.target as Node)) {
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  //

  return (
    <div
      className="flex-grow-1 d-flex"
      ref={submenuRef} // RESET THE NAVIGATION WHEN CLICKING OUTSIDE
    >
      <aside className="d-flex position-relative">
        <div className={css(navigationPanelRootStyles('primary', overlay, isExpanded))} {...rest}>
          <PrimaryPanel isExpanded={isExpanded} navigationTree={itemsInPrimary} handleItemClick={handleItemClick} />
        </div>
      </aside>
      <main className={css(openCloseSecondaryPanel(openSubmenu.length > 0))}>
        <div className={css(navigationPanelRootStyles('secondary', overlay, true))} {...rest}>
          <SecondaryPanel
            submenu={openSubmenu}
            handleItemClick={handleItemClick}
            handleBackClick={handleBackClick}
            showBackButton={!isSubmenuLevelOne}
          />
        </div>
      </main>
    </div>
  );
};
