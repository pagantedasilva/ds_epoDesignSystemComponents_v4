import React, { useState, useRef, useEffect } from 'react';
import { useStyletron } from '../../Themes';
import { PrimaryPanel } from './primaryPanel';
import { SecondaryPanel } from './secondaryPanel';
import { NavigationPanelProps } from './types';
import { navigationPanelRootStyles } from './styles';
import { convertToLinkedList } from './utils';
import { LinkedListItemType } from './types';
import { getParent } from './utils';

export const NavigationWebApp = (props: NavigationPanelProps) => {
  const { className, theme, overlay, isExpanded, navigation = [], ...rest } = props;
  const [css] = useStyletron();

  const linkedList: LinkedListItemType[] = convertToLinkedList(navigation);
  const itemsInPrimary = linkedList.filter((item) => item.parent === '');

  const [openSubmenu, setOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [isSubmenuLevelOne, setIsSubmenuLevelOne] = useState<boolean>(true);
  
  
  const handleItemClick = (item: LinkedListItemType) => {
    if (item.children && Array.isArray(item.children) && item.children.length > 0) {
      const children = linkedList.filter((linkedItem) => linkedItem.parent === item.id);
      setOpenSubmenu(children);
      setIsSubmenuLevelOne(!item.id.includes('.'));
      console.log('GO TO SUBMENU:', item.id);
    } else {
      console.log('GO TO CONTENT:', item.label);
      setOpenSubmenu([]);
    }
  };

  const handleBackClick = () => {
    const parentItemId = openSubmenu.length > 0 ? getParent(openSubmenu[0].id) : '';
    const grandparentItemId = openSubmenu.length > 0 ? getParent(parentItemId) : '';
    const parentFamilyItems = linkedList.filter((item) => item.parent === grandparentItemId);
    setOpenSubmenu(parentFamilyItems);
    console.log({ grandparentItemId });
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
    <div className="flex-grow-1 d-flex">
      <aside className="d-flex position-relative">
        <div className={css(navigationPanelRootStyles('primary', overlay, isExpanded))} {...rest}>
          <PrimaryPanel 
            isExpanded={isExpanded} 
            navigationTree={itemsInPrimary} 
            handleItemClick={handleItemClick} 
          />
        </div>
      </aside>
      {openSubmenu.length > 0 && (
        <main className="flex-grow-1">
          <div ref={submenuRef} className={css(navigationPanelRootStyles('secondary', overlay, true))} {...rest}>
            <SecondaryPanel
              submenu={openSubmenu}
              handleItemClick={handleItemClick}
              handleBackClick={handleBackClick}
              showBackButton={!isSubmenuLevelOne}
            />
          </div>
        </main>
      )}
    </div>
  );
};
