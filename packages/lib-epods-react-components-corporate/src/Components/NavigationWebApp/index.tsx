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
  navigationUtilitiesMenuButton,
} from './styles';
import { Button } from '../Button';
import { NavigationItem } from '../NavigationItem';

export const NavigationWebApp = (props: NavigationPanelProps) => {
  const { isMenuOpen, toggleMenu, navigation = [], navigationUtilitiesList, navigationUtilitiesContent } = props;

  const [css] = useStyletron();

  const linkedList: LinkedListItemType[] = convertToLinkedList(navigation);

  const utilitiesMenuRef = useRef<HTMLDivElement | null>(null);
  const submenuRef = useRef<HTMLDivElement | null>(null);

  const [selectedUtility, setSelectedUtility] = useState('');
  const [itemsInPrimary, setItemsInPrimary] = useState(linkedList.filter((item) => item.parent === ''));
  const [openSubmenu, setOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [oldOpenSubmenu, setOldOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isSubmenuLevelOne, setIsSubmenuLevelOne] = useState<boolean>(true);

  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isUtilitiesPanelOpen, setIsUtilitiesPanelOpen] = useState(false);

  useEffect(() => {
    if (!isFirstLoad) {
      if (isMobile) {
        setIsMobileMenuOpen(isMenuOpen);
        setIsExpanded(true);
      } else {
        setIsExpanded(isMenuOpen);
        setIsMobileMenuOpen(false);
      }
    }
  }, [isMenuOpen]);

  const handleResize = () => {
    const isMobileNow = window.innerWidth < 768;
    if (isMobile !== isMobileNow) {
      setIsMobile(isMobileNow);
    }
  };

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    // handleResize();

    setIsMobileMenuOpen(false);
    if (isMobile) {
      toggleMenu(false);
    } else {
      setIsExpanded(!!openSubmenu);
      toggleMenu(!!openSubmenu);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobile]);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    toggleMenu(!isMobile);
    setIsFirstLoad(false);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleItemClick = (item: LinkedListItemType) => {
    if (item.children?.length > 0) {
      const children = linkedList.filter((linkedItem) => linkedItem.parent === item.id);
      setOpenSubmenu(children);
      setOldOpenSubmenu(openSubmenu);
      setIsSubmenuLevelOne(!item.id.includes('.'));
    } else if (isMobile) {
      setIsUtilitiesPanelOpen(false);
      setIsMobileMenuOpen(false);
      setIsExpanded(false);
      toggleMenu(false);
    } else {
      setOpenSubmenu([]);
      setIsExpanded(false);
      toggleMenu(false);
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

    if (!isMobile) {
      setIsExpanded(false);
    }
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
      !utilitiesMenuRef?.current?.contains(event.target as Node) &&
      !submenuRef?.current?.contains(event.target as Node)
    ) {
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);
      setIsUtilitiesPanelOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [openSubmenu, itemsInPrimary]);

  const handleEscapeKey = (event: KeyboardEvent) => {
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

  return (
    <div className="flex-grow-1 d-flex">
      <aside className="d-flex position-relative">
        <div className={css(navigationPrimaryPanelStyles(isMobileMenuOpen, isExpanded, openSubmenu))}>
          {isExpanded && (
            <div className={css(navTopUtilitiesStyles)} ref={utilitiesMenuRef}>
              {navigationUtilitiesList?.map((item) => {
                return (
                  <Button
                    key={`utilities_list_button_${item.name}`}
                    aria-label={`${item.label} button`}
                    shape="round"
                    theme="minimal-inverted"
                    onClick={() => {
                      setSelectedUtility(item.name);
                    }}
                    iconBefore={item.icon}
                    className={css(navigationUtilitiesMenuButton(selectedUtility === item.name))}
                  />
                );
              })}
            </div>
          )}
          {selectedUtility == '' && (
            <PrimaryPanel isExpanded={isExpanded} navigationTree={itemsInPrimary} handleItemClick={handleItemClick} />
          )}
        </div>
      </aside>

      <main className={css(openCloseSecondaryPanel(openSubmenu.length > 0 || selectedUtility != ''))}>
        {/* {isExpanded && <div className={css(navTopUtilitiesStyles)}>{navigationUtilitiesMenu}</div>} */}

        <div
          className={css(navigationSecondaryPanelStyles(openSubmenu.length > 0 || selectedUtility != ''))}
          ref={submenuRef}
        >
          {selectedUtility == '' && (
            <SecondaryPanel
              submenu={openSubmenu}
              handleItemClick={handleItemClick}
              handleBackClick={handleBackClick}
              showBackButton={isUtilitiesPanelOpen ? true : !isSubmenuLevelOne}
            />
          )}
          {selectedUtility !== '' && (
            <>
              <NavigationItem
                isCard={false}
                icon="arrow_back"
                isExpanded
                theme="secondary"
                // onKeyDown={(e) => {
                //   handleKeyDown(e, 0, navigableItems.length);
                // }}
                data-kb-key={0}
                handleClick={() => setSelectedUtility('')}
              >
                Back to navigation
              </NavigationItem>
              {navigationUtilitiesContent?.find((item) => item.utilityName === selectedUtility)?.utilityContent?.()}
            </>
          )}
        </div>
      </main>
    </div>
  );
};
