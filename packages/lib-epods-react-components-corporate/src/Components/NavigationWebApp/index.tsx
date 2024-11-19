import React, { useState, useRef, useEffect } from 'react';
import { useStyletron } from '../../Themes';
import { PrimaryPanel } from './primaryPanel';
import { SecondaryPanel } from './secondaryPanel';
import { LinkedListItemType, NavigationPanelProps } from './types';
import { convertToLinkedList, getParent } from './utils';
import {
  navigationPrimaryPanelStyles,
  navigationSecondaryPanelStyles,
  openCloseSecondaryPanel,
  navTopUtilitiesStyles,
} from './styles';

export const NavigationWebApp = (props: NavigationPanelProps) => {
  const {
    isOpenOrExpanded,
    setIsOpenOrExpanded,
    navigation = [],
    languages = [],
    navigationUtilitiesMenu,
    navigationUtilitiesContent,
    selectedUtility,
    resetSelectedUtility,
  } = props;

  const linkedList: LinkedListItemType[] = convertToLinkedList(navigation);
  const [itemsInPrimary, setItemsInPrimary] = useState(linkedList.filter((item) => item.parent === ''));
  const [openSubmenu, setOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [oldOpenSubmenu, setOldOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [isSubmenuLevelOne, setIsSubmenuLevelOne] = useState<boolean>(true);

  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [isMobile, setIsMobile] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(!isMobile);
  const [isExpanded, setIsExpanded] = useState(true);
  // const [isAutomatic, setIsAutomatic] = useState(!isMobile);
  const [isUtilitiesPanelOpen, setIsUtilitiesPanelOpen] = useState(false);

  useEffect(() => {
    if (!isFirstLoad) {
      setIsMenuOpen(isOpenOrExpanded);
      setIsExpanded(isOpenOrExpanded);
    }
  }, [isOpenOrExpanded]);

  useEffect(() => {
    const handleResize = () => {
      const isMobileNow = window.innerWidth < 768;
      if (isMobile !== isMobileNow) {
        setIsMobile(isMobileNow);
      }
    };

    window.addEventListener('resize', handleResize);

    // Call handleResize initially in case the window size is already below 768px
    handleResize();
    setIsFirstLoad(false);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // const handleExpander = () => {
  //   setisMobile(window.matchMedia('(max-width: 768px)').matches);
  //   if (isMobile) {
  //     setIsMenuOpen(!isMenuOpen);
  //     setIsExpanded(true);
  //   } else {
  //     setIsExpanded(!isExpanded);
  //     setIsAutomatic(false);
  //   }
  // };

  const contract = () => {
    if (!isMobile) {
      setIsExpanded(false);
    }
  };

  const utilitiesMenuRef = useRef<HTMLDivElement | null>(null);
  const submenuRef = useRef<HTMLDivElement | null>(null);

  const handleItemClick = (item: LinkedListItemType) => {
    setIsUtilitiesPanelOpen(false);
    if (item.children && Array.isArray(item.children) && item.children.length > 0) {
      const children = linkedList.filter((linkedItem) => linkedItem.parent === item.id);
      setOpenSubmenu(children);
      setOldOpenSubmenu(openSubmenu);
      setIsSubmenuLevelOne(!item.id.includes('.')); //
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
    if (isUtilitiesPanelOpen) {
      setOpenSubmenu(oldOpenSubmenu);
    } else {
      const parentItemId = openSubmenu.length > 0 ? getParent(openSubmenu[0].parent) : '';
      const parentFamilyItems = linkedList.filter((item) => item.parent === parentItemId);
      setOpenSubmenu(parentFamilyItems);
      setIsSubmenuLevelOne(!parentItemId.includes('.'));
      setOldOpenSubmenu(openSubmenu);
    }
    setIsUtilitiesPanelOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      (utilitiesMenuRef.current && !utilitiesMenuRef.current.contains(event.target as Node)) ||
      (submenuRef.current && !submenuRef.current.contains(event.target as Node))
    ) {
      console.log('fuera!!!');
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);
      setIsUtilitiesPanelOpen(false);
      if (resetSelectedUtility) {
        resetSelectedUtility();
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

  const handleEscapeKey = (event: KeyboardEvent) => {
    if (resetSelectedUtility) {
      resetSelectedUtility();
    }

    if (event.key === 'Escape' && openSubmenu.length > 0) {
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);

      const activeItem = itemsInPrimary.find((item) => item.isActive);
      if (activeItem) {
        const element = document.querySelector(
          `[data-kb-key="${itemsInPrimary.findIndex((item) => item.id === activeItem.id)}"]`
        ) as HTMLElement;
        if (element) {
          element.focus();
        }
      }
    }
  };

  const [css] = useStyletron();
  return (
    <>
      <div className="flex-grow-1 d-flex">
        <aside className="d-flex position-relative">
          <div className={css(navigationPrimaryPanelStyles(isMenuOpen, isExpanded, openSubmenu))}>
            {isExpanded && (
              <div className={css(navTopUtilitiesStyles)} ref={utilitiesMenuRef}>
                {navigationUtilitiesMenu}
              </div>
            )}
            {selectedUtility == '' && (
              <PrimaryPanel isExpanded={isExpanded} navigationTree={itemsInPrimary} handleItemClick={handleItemClick} />
            )}
          </div>
        </aside>

        <main className={css(openCloseSecondaryPanel(openSubmenu.length > 0))}>
          {isExpanded && <div className={css(navTopUtilitiesStyles)}>{navigationUtilitiesMenu}</div>}
          <div className={css(navigationSecondaryPanelStyles(openSubmenu.length > 0))} ref={submenuRef}>
            {selectedUtility == '' && (
              <SecondaryPanel
                submenu={openSubmenu}
                handleItemClick={handleItemClick}
                handleBackClick={handleBackClick}
                showBackButton={isUtilitiesPanelOpen ? true : !isSubmenuLevelOne}
              />
            )}
            {selectedUtility != '' && navigationUtilitiesContent}
          </div>
        </main>
      </div>
    </>
  );
};
