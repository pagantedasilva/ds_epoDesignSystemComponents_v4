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

  const { isExpanded = false, setIsExpanded, contract, navigation = [], languages = [] } = props;

  const linkedList: LinkedListItemType[] = convertToLinkedList(navigation);
  const languagesList: LinkedListItemType[] = convertToLinkedList(languages);
  const [itemsInPrimary, setItemsInPrimary] = useState(linkedList.filter((item) => item.parent === '')); // Extracts the items to be rendered in the primaryPanel
  const [openSubmenu, setOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [isSubmenuLevelOne, setIsSubmenuLevelOne] = useState<boolean>(true);
  const [isLanguagesOpen, setIsLanguagesOpen] = useState<boolean>(false);

  const submenuRef = useRef<HTMLDivElement | null>(null);

  const handleLanguagesButton = () => {
    setIsLanguagesOpen(!isLanguagesOpen);
    const oldOpenSubmenu = [...openSubmenu];
    setOpenSubmenu(languagesList);
  };

  const handleItemClick = (item: LinkedListItemType) => {
    setIsLanguagesOpen(false);
    if (item.children && Array.isArray(item.children) && item.children.length > 0) { // If it opens a submenu
      const children = linkedList.filter((linkedItem) => linkedItem.parent === item.id);
      setOpenSubmenu(children); // Go deeper!
      setIsSubmenuLevelOne(!item.id.includes('.')); // 
      console.log({ openSubmenu });
    } else { // If it doesnt' opens a submenu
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
    setIsLanguagesOpen(false);
    const parentItemId = openSubmenu.length > 0 ? getParent(openSubmenu[0].parent) : ''; // Finds out its parent
    const parentFamilyItems = linkedList.filter((item) => item.parent === parentItemId); // And finds out the list at parent's level
    setOpenSubmenu(parentFamilyItems);
    setIsSubmenuLevelOne(!parentItemId.includes('.'));
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (submenuRef.current && !submenuRef.current.contains(event.target as Node)) {
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);
      setIsLanguagesOpen(false);
    }
  };

  const handleEscapeKey = (event: KeyboardEvent) => {
    setIsLanguagesOpen(false);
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

  const [css] = useStyletron();
  return (
    <>
      <div
        className="flex-grow-1 d-flex"
      >
        <aside className="d-flex position-relative">
          <div className={css(navigationPrimaryPanelStyles(isExpanded, openSubmenu))}>
            {isExpanded &&
              <div className={css(navTopUtilitiesStyles)}>
                <Button aria-label="person button" onlyIcon shape="round" theme="minimal-inverted" iconBefore="person"></Button>
                <Button aria-label="language button" shape="round" theme="minimal-inverted" onClick={() => handleLanguagesButton()}>EN</Button>
                <Button aria-label="apps button" onlyIcon shape="round" theme="minimal-inverted" iconBefore="apps"></Button>
              </div>
            }
            <PrimaryPanel isExpanded={isExpanded} navigationTree={itemsInPrimary} handleItemClick={handleItemClick} />
          </div>
        </aside>

        <main className={css(openCloseSecondaryPanel(openSubmenu.length > 0))}>
          {isExpanded &&
            <div className={css(navTopUtilitiesStyles)}>
              <Button aria-label="person button" onlyIcon shape="round" theme="minimal-inverted" iconBefore="person"></Button>
              <Button aria-label="language button" shape="round" theme="minimal-inverted" onClick={() => handleLanguagesButton()}>EN</Button>
              <Button aria-label="apps button" onlyIcon shape="round" theme="minimal-inverted" iconBefore="apps"></Button>
            </div>
          }
          <div className={css(navigationSecondaryPanelStyles(openSubmenu.length > 0))}
            ref={submenuRef}
          >
            <SecondaryPanel
              submenu={isLanguagesOpen ? languages : openSubmenu}
              handleItemClick={handleItemClick}
              handleBackClick={handleBackClick}
              showBackButton={isLanguagesOpen ? true : !isSubmenuLevelOne}
            />
          </div>
        </main>
      </div>
    </>
  );
};
