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
  navigationWrapper,
  fadeOut,
  fadeIn,
} from './styles';
import { Button } from '../Button';
import { NavigationItem } from '../NavigationItem';
import { NavigationUtilitiesListComponent } from './utilitiesListMenu';

export const NavigationWebApp = (props: NavigationPanelProps & { webAppsHeaderRef: React.RefObject<HTMLDivElement> }) => {
  // PROPS
  const {
    isInitiallyAutomatic,
    isMenuOpenOrExpanded,
    setIsMenuOpenOrExpanded,
    toggleMenu,
    navigation = [],
    navigationUtilitiesList,
    navigationUtilitiesContent,
    selectedLanguageLabel,
  } = props;

  // INITIAL OPERATIONS
  const linkedList: LinkedListItemType[] = convertToLinkedList(navigation);

  ///////////////////////////////////////////////////
  // STATES
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isAutomatic, setIsAutomatic] = useState(isInitiallyAutomatic && !isMobile);
  const [isExpanded, setIsExpanded] = useState(isMenuOpenOrExpanded);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // NAVIGATION
  const [itemsInPrimary, setItemsInPrimary] = useState(linkedList.filter((item) => item.parent === ''));
  const [openSubmenu, setOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [oldOpenSubmenu, setOldOpenSubmenu] = useState<LinkedListItemType[]>([]);
  const [isSubmenuLevelOne, setIsSubmenuLevelOne] = useState<boolean>(true);

  // RELATED TO UTILITIES
  const [isUtilitiesPanelOpen, setIsUtilitiesPanelOpen] = useState(false);
  const [selectedUtility, setSelectedUtility] = useState('');

  // ARELATED TO ANIMATIONS
  const [isTransitioning, setIsTransitioning] = useState(false);

  /////////////////
  // REFS
  const utilitiesMenuRef = useRef<HTMLDivElement | null>(null);
  const submenuRef = useRef<HTMLDivElement | null>(null);
  ///////////////////////////////////////////////////


  //////////////////////
  // FUNCTIONS
  const handleResize = () => {
    const isMobileNow = window.innerWidth < 768;
    if (isMobile !== isMobileNow) {
      setIsMobile(isMobileNow);
    }
  }; // OK!

  const handleItemClick = (item: LinkedListItemType) => {
    setIsTransitioning(true); // Iniciar la transición
    console.log('INICIANDO LA TRANSICION');

    setTimeout(() => {

      if (item.children?.length > 0) {
        const children = linkedList.filter((linkedItem) => linkedItem.parent === item.id);
        setOpenSubmenu(children);
        setOldOpenSubmenu(openSubmenu);
        setIsSubmenuLevelOne(!item.id.includes('.'));
        if (isAutomatic) { toggleMenu(false) }
      } else if (isMobile) {
        setIsUtilitiesPanelOpen(false);
        setIsMobileMenuOpen(false);
        setIsMenuOpenOrExpanded(isInitiallyAutomatic ? false : isMenuOpenOrExpanded);
        setIsExpanded(isAutomatic ? false : isMenuOpenOrExpanded);
        toggleMenu(false);
      } else {
        setIsMenuOpenOrExpanded(false);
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

      if (!isMobile && isAutomatic) {
        setIsExpanded(false);
      }

      setIsTransitioning(false); // Finalizar la transición
      console.log('FINALIZANDO LA TRANSICION');
    }, 300); // Duración de la animación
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
      !submenuRef?.current?.contains(event.target as Node) &&
      !props.webAppsHeaderRef?.current?.contains(event.target as Node)
    ) {
      setOpenSubmenu([]);
      setIsSubmenuLevelOne(true);
      setIsUtilitiesPanelOpen(false);
      setIsAutomatic(false);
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

  //////////////////////
  // EFFECTS
  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    toggleMenu(!isMobile);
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
    } else {
      setIsExpanded(!!openSubmenu);
      toggleMenu(!!openSubmenu);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobile]);

  useEffect(() => {
    if (!isAutomatic) {
      if (isMobile) {
        setIsMobileMenuOpen(isMenuOpenOrExpanded);
        if (isExpanded) {
          setSelectedUtility('');
          setOpenSubmenu([]);
        }
        setIsExpanded(true);
      } else {
        setIsExpanded(isMenuOpenOrExpanded);
        setIsMobileMenuOpen(false);
      }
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

  ///////////
  // CONSOLE
  // console.clear();
  // console.log({ isAutomatic });
  // console.log({ isMenuOpenOrExpanded });
  // console.log({ isExpanded });
  // console.log({ isMobile });
  // console.log({ isMobileMenuOpen });
  // console.log({ isSubmenuLevelOne });
  // console.log({ openSubmenu });
  // console.log({ selectedUtility });


  // JSX
  const [css] = useStyletron();
  return (
    <div className={css(navigationWrapper)} ref={submenuRef}>
      <aside className="d-flex position-relative">
        <div className={css(navigationPrimaryPanelStyles(isMenuOpenOrExpanded))}>
          {isMobileMenuOpen && <NavigationUtilitiesListComponent
            isExpanded={isExpanded}
            navigationUtilitiesList={navigationUtilitiesList}
            selectedUtility={selectedUtility}
            setSelectedUtility={setSelectedUtility}
          />}
          {(!isMobile || (isMobile && isMobileMenuOpen && openSubmenu.length === 0 && selectedUtility == '')) && (
            <PrimaryPanel isExpanded={isExpanded} navigationTree={itemsInPrimary} handleItemClick={handleItemClick} />
          )}
        </div>
      </aside>

      <main className={css(openCloseSecondaryPanel(openSubmenu.length > 0 || selectedUtility != ''))}>
        {isMobileMenuOpen && <NavigationUtilitiesListComponent
          isExpanded={isExpanded}
          navigationUtilitiesList={navigationUtilitiesList}
          selectedUtility={selectedUtility}
          setSelectedUtility={setSelectedUtility}
        />
        }

        <div
          className={css(navigationSecondaryPanelStyles(openSubmenu.length > 0 || selectedUtility != ''))}
        >
          {selectedUtility == '' && (
            <div className={isTransitioning ? css(fadeOut) : css(fadeIn)}>
            <SecondaryPanel
              submenu={openSubmenu}
              handleItemClick={handleItemClick}
              handleBackClick={handleBackClick}
              showBackButton={isMobile ? true : !isSubmenuLevelOne}
            />
            </div>
          )}

          {(selectedUtility !== '' && isMobileMenuOpen) && (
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
      </main>
    </div>
  );
};
