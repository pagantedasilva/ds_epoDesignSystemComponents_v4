import React, { useState, useRef, useEffect } from 'react';
import { useStyletron } from '../../Themes';
import { PrimaryPanel } from './primaryPanel';
import { SecondaryPanel } from './secondaryPanel';
import { NavigationPanelProps } from './types';
import { navigationPrimaryPanelStyles, navigationSecondaryPanelStyles, openCloseSecondaryPanel } from './styles';
import { convertToLinkedList } from './utils';
import { LinkedListItemType } from './types';
import { getParent } from './utils';

export const NavigationWebApp = (props: NavigationPanelProps) => {

  const { className, theme, overlay, isExpanded = false, setIsExpanded, contract, navigation = [], ...rest } = props;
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
      setIsExpanded(false);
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
  const submenuRef = useRef<HTMLDivElement | null>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (submenuRef.current && !submenuRef.current.contains(event.target as Node)) {
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);
    }
  };

  const handleEscapeKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && openSubmenu.length > 0) {
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);
      
      const activeItem = itemsInPrimary.find(item => item.isActive);
      if (activeItem) {
        const element = document.querySelector(`[data-kb-key="${itemsInPrimary.findIndex(item => item.id === activeItem.id)}"]`) as HTMLElement;
        if (element) {
          element.focus();
        }
      }
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [openSubmenu, itemsInPrimary]); 

  return (
    <div
      className="flex-grow-1 d-flex"
      >
      <aside className="d-flex position-relative">
        <div className={css(navigationPrimaryPanelStyles(overlay, isExpanded, openSubmenu))} {...rest}>
          <PrimaryPanel isExpanded={isExpanded} navigationTree={itemsInPrimary} handleItemClick={handleItemClick} />
        </div>
      </aside>
      <main className={css(openCloseSecondaryPanel(openSubmenu.length > 0))}>
        <div className={css(navigationSecondaryPanelStyles(overlay, openSubmenu.length>0))} {...rest}
            ref={submenuRef} // RESET THE NAVIGATION WHEN CLICKING OUTSIDE
          >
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
