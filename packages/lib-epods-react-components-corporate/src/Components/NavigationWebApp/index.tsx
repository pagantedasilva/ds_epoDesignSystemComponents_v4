import React, { useState, useRef, useEffect } from 'react';
import { useStyletron } from '../../Themes';
import { PrimaryPanel } from './primaryPanel';
import { SecondaryPanel } from './secondaryPanel';
import { LinkedListItemType, NavigationPanelProps } from './types';
import { convertToLinkedList, getParent } from './utils';
import {
  navigationUtilitiesAndPrimaryPanelWrapper,
  navigationUtilitiesAndSecondaryPanelWrapper,
  navigationSecondaryPanelWrapper,
  mainWrapperInSecondaryPanel,
  navigationWrapper,
  fadeOut,
  fadeIn,
  moveDown,
  moveLeft,
  mainWrapperInPrimaryPanel,
} from './styles';
import { NavigationItem } from '../NavigationItem';
import { NavigationUtilitiesListComponent } from './utilitiesListMenu';

export const NavigationWebApp = (
  props: NavigationPanelProps & { webAppsHeaderRef: React.RefObject<HTMLDivElement> }
) => {
  const {
    isInitiallyCollapsed = false,
    isMenuOpenOrExpanded,
    toggleMenu,
    navigation = [],
    navigationUtilitiesList,
    navigationUtilitiesContent,
    selectedLanguageLabel,
  } = props;

  const [css] = useStyletron();

  const linkedList: LinkedListItemType[] = convertToLinkedList(navigation);

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isFirstPanelClick, setIsFirstPanelClick] = useState<boolean>(true);

  const [itemsInPrimary, setItemsInPrimary] = useState(linkedList.filter((item) => item.parent === ''));
  const [openSubmenu, setOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [oldOpenSubmenu, setOldOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [isSubmenuLevelOne, setIsSubmenuLevelOne] = useState<boolean>(true);

  const [isUtilitiesPanelOpen, setIsUtilitiesPanelOpen] = useState(false);
  const [selectedUtility, setSelectedUtility] = useState('');

  const [isTransitioning, setIsTransitioning] = useState(false);

  const submenuRef = useRef<HTMLDivElement | null>(null);

  const handleResize = () => {
    const isMobileNow = window.innerWidth < 768;
    if (isMobile !== isMobileNow) {
      setIsMobile(isMobileNow);
    }
  };

  const handleItemClick = (item: LinkedListItemType) => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (item.children?.length > 0) {
        const children = linkedList.filter((linkedItem) => linkedItem.parent === item.id);
        setOpenSubmenu(children);
        setOldOpenSubmenu(openSubmenu);
        setIsSubmenuLevelOne(!item.id.includes('.'));
        if (isFirstPanelClick && !isMobile) {
          setIsExpanded(false);
          toggleMenu(false);
          setIsFirstPanelClick(false);
        }
      } else if (isMobile) {
        setIsUtilitiesPanelOpen(false);
        setIsMobileMenuOpen(false);
        setIsExpanded(true);
        toggleMenu(false);
      } else {
        setOpenSubmenu([]);
        setIsExpanded(false);
        toggleMenu(false);
        setIsFirstPanelClick(false);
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

      setIsTransitioning(false);
    }, 300);
  };

  const handleBackClick = () => {
    setIsTransitioning(true);
    setTimeout(() => {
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
      setIsTransitioning(false);
    }, 300);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      !submenuRef?.current?.contains(event.target as Node) &&
      !props.webAppsHeaderRef?.current?.contains(event.target as Node)
    ) {
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);
      setIsUtilitiesPanelOpen(false);
      toggleMenu(false);
    }
  };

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

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    // if (isMobile) {
    //   toggleMenu(false);
    //   setIsExpanded(true);
    // } else {
    //   if(isInitiallyCollapsed) {
    //     toggleMenu(false);
    //     setIsExpanded(false);
    //   } else {
    //     toggleMenu(true);
    //     setIsExpanded(true);
    //   }
    // }
    // toggleMenu(!isMobile);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    // handleResize();
    setIsMobileMenuOpen(false);
    if (isMobile) {
      toggleMenu(false);
      setIsExpanded(true);
    } else {
      setSelectedUtility('');
      setIsExpanded(!!openSubmenu && !isInitiallyCollapsed);
      toggleMenu(!!openSubmenu && !isInitiallyCollapsed);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) {
      setIsMobileMenuOpen(isMenuOpenOrExpanded);
      setSelectedUtility('');
      setOpenSubmenu([]);
      setIsExpanded(true);
    } else {
      setIsExpanded(isMenuOpenOrExpanded);
    }
  }, [isMenuOpenOrExpanded]);

  useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [openSubmenu, itemsInPrimary]);

  return (
    <div className={css(navigationWrapper)} ref={submenuRef}>
      {isMobileMenuOpen && (
        <NavigationUtilitiesListComponent
          isExpanded={isExpanded}
          navigationUtilitiesList={navigationUtilitiesList}
          selectedUtility={selectedUtility}
          setSelectedUtility={setSelectedUtility}
        />
      )}
      <div className="position-relative w-100 h-100">
        <aside className="d-flex position-relative h-100">
          <div className={css(navigationUtilitiesAndPrimaryPanelWrapper(isMenuOpenOrExpanded))}>
            {(!isMobile || (isMobile && isMobileMenuOpen && openSubmenu.length === 0 && selectedUtility == '')) && (
              <div role="menu" aria-orientation="vertical" className={css(mainWrapperInPrimaryPanel)}>
                <PrimaryPanel
                  isExpanded={isExpanded}
                  navigationTree={itemsInPrimary}
                  handleItemClick={handleItemClick}
                />
              </div>
            )}
          </div>
        </aside>

        <main
          className={css(navigationUtilitiesAndSecondaryPanelWrapper(openSubmenu.length > 0 || selectedUtility != ''))}
        >
          <div className={css(mainWrapperInSecondaryPanel)}>
            <div className={css({ padding: 'var(--epods--space-inset-s)' })}>
              {/* {isMobileMenuOpen && (
          <NavigationUtilitiesListComponent
            isExpanded={isExpanded}
            navigationUtilitiesList={navigationUtilitiesList}
            selectedUtility={selectedUtility}
            setSelectedUtility={setSelectedUtility}
          />
        )} */}

              {/* <div className={css(navigationSecondaryPanelWrapper(openSubmenu.length > 0 || selectedUtility != ''))}> */}
              {selectedUtility == '' && (
                <div
                  className={`${css(mainWrapperInSecondaryPanel)} ${isTransitioning ? css(fadeOut) + ' ' + css(moveLeft) : css(fadeIn)}`}
                >
                  <SecondaryPanel
                    submenu={openSubmenu}
                    handleItemClick={handleItemClick}
                    handleBackClick={handleBackClick}
                    showBackButton={isMobile ? true : !isSubmenuLevelOne}
                  />
                </div>
              )}

              {selectedUtility !== '' && isMobileMenuOpen && (
                // SHOW SELECTED UTILITY
                <>
                  <NavigationItem
                    isCard={false}
                    icon="arrow_back"
                    isExpanded
                    theme="secondary"
                    data-kb-key={0}
                    handleClick={() => setSelectedUtility('')}
                  >
                    Back to navigation
                  </NavigationItem>
                  {navigationUtilitiesContent?.find((item) => item.utilityName === selectedUtility)?.utilityContent?.()}
                </>
                /////////////////////////
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
