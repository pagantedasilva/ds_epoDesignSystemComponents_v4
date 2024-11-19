import React, { useState, useRef, useEffect } from 'react';
import { useStyletron } from '../../Themes';
import { PrimaryPanel } from './primaryPanel';
import { SecondaryPanel } from './secondaryPanel';
import { NavigationPanelProps } from './types';
import { navigationPrimaryPanelStyles, navigationSecondaryPanelStyles, openCloseSecondaryPanel } from './styles';
import { convertToLinkedList } from './utils';
import { LinkedListItemType } from './types';
import { getParent } from './utils';
import { navTopUtilitiesStyles } from './styles';
import { Button } from '@epo/epods-react-components';

export const NavigationWebApp = (props: NavigationPanelProps) => {

  const { isExpanded = false, setIsExpanded, contract, navigation = [], languages = [], navigationUtilitiesMenu, navigationUtilitiesContent, selectedUtility, resetSelectedUtility } = props;

  const linkedList: LinkedListItemType[] = convertToLinkedList(navigation);
  const [itemsInPrimary, setItemsInPrimary] = useState(linkedList.filter((item) => item.parent === '')); // Extracts the items to be rendered in the primaryPanel
  const [openSubmenu, setOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [oldOpenSubmenu, setOldOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [isSubmenuLevelOne, setIsSubmenuLevelOne] = useState<boolean>(true);
  const [isLanguagesOpen, setIsLanguagesOpen] = useState<boolean>(false);

  const submenuRef = useRef<HTMLDivElement | null>(null);

  const handleItemClick = (item: LinkedListItemType) => {
    setIsLanguagesOpen(false);
    if (item.children && Array.isArray(item.children) && item.children.length > 0) { // If it opens a submenu
      console.log('CLICK EN EL IF');
      const children = linkedList.filter((linkedItem) => linkedItem.parent === item.id);
      setOpenSubmenu(children); // Go deeper!
      setOldOpenSubmenu(openSubmenu);
      setIsSubmenuLevelOne(!item.id.includes('.')); // 
    } else { // If it doesnt' opens a submenu
      console.log('CLICK EN EL ELSE');
      setOpenSubmenu([]);
      setIsExpanded(false);
    }

    if (!item.id.includes('.')) // Finds out who's the parent of the current submenu to mark it as 'active'. This will be usefull to render it in red.
      setItemsInPrimary((previous) => // To pass the list of itemsInPrimary to the primaryPanel as a prop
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
    if (isLanguagesOpen) { // If is a language restore the last openSubmenu
      setOpenSubmenu(oldOpenSubmenu);
    } else { // Else, go back
      const parentItemId = openSubmenu.length > 0 ? getParent(openSubmenu[0].parent) : ''; // Finds out its parent
      const parentFamilyItems = linkedList.filter((item) => item.parent === parentItemId); // And finds out the list at parent's level
      setOpenSubmenu(parentFamilyItems);
      setIsSubmenuLevelOne(!parentItemId.includes('.'));
      setOldOpenSubmenu(openSubmenu);
    }
    setIsLanguagesOpen(false);
  };

  // const handleClickOutside = (event: MouseEvent) => {
  //   if (submenuRef.current && !submenuRef.current.contains(event.target as Node)) {
  //     setOpenSubmenu([]);
  //     setIsSubmenuLevelOne(true);
  //     setIsLanguagesOpen(false);
  //     if (resetSelectedUtility) {
  //       resetSelectedUtility();
  //   }
  //   }
  // };

  const handleEscapeKey = (event: KeyboardEvent) => {
    if (resetSelectedUtility) {
      resetSelectedUtility();
    }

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

  // useEffect(() => {
  //   document.addEventListener('mousedown', handleClickOutside);
  //   return () => {
  //     document.removeEventListener('mousedown', handleClickOutside);
  //   };
  // }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [openSubmenu, itemsInPrimary]);

  const [css] = useStyletron();
  return (
    <>
      <div
        className="flex-grow-1 d-flex"
      >
        <aside className="d-flex position-relative">
          <div className={css(navigationPrimaryPanelStyles(isExpanded, openSubmenu))}>
            {isExpanded &&
              <div className={css(navTopUtilitiesStyles)}>{navigationUtilitiesMenu}</div>
            }
            {selectedUtility == '' && <PrimaryPanel isExpanded={isExpanded} navigationTree={itemsInPrimary} handleItemClick={handleItemClick} />}
          </div>
        </aside>

        <main className={css(openCloseSecondaryPanel(openSubmenu.length > 0))}>
          {isExpanded &&
            <div className={css(navTopUtilitiesStyles)}>{navigationUtilitiesMenu}</div>
          }
          <div className={css(navigationSecondaryPanelStyles(openSubmenu.length > 0))}
          ref={submenuRef}
          >
            {selectedUtility == '' && <SecondaryPanel submenu={openSubmenu} handleItemClick={handleItemClick} handleBackClick={handleBackClick} showBackButton={isLanguagesOpen ? true : !isSubmenuLevelOne} />}
            {selectedUtility != '' && navigationUtilitiesContent}
          </div>
        </main>
      </div>
    </>
  );
}