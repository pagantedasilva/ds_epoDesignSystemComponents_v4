import React, { useState, useRef, useEffect, useImperativeHandle } from 'react';
import { useStyletron } from '../../Themes';
import { PrimaryPanel } from './subcomponents/primaryPanel';
import { SecondaryPanel } from './subcomponents/secondaryPanel';
import { LinkedListItemType, NavigationPanelProps } from './types';
import { convertToLinkedList, getParent } from './utils';
import {
  navigationUtilitiesAndPrimaryPanelWrapper,
  navigationUtilitiesAndSecondaryPanelWrapper,
  mainWrapperInSecondaryPanel,
  navigationWrapper,
  mainWrapperInPrimaryPanel,
} from './styles';
import { NavigationUtilitiesListComponent } from './subcomponents/utilitiesListMenu';
import { UtilityPanel } from './subcomponents/utilityPanel';

export const WebAppsNavigation = React.forwardRef(
  (props: NavigationPanelProps & { webAppsHeaderRef: React.RefObject<HTMLDivElement> }, ref) => {
    const {
      isInitiallyCollapsed = false,
      isMenuOpenOrExpanded,
      toggleMenu,
      navigation = [],
      navigationUtilitiesList,
      navigationUtilitiesContent,
    } = props;

    const [css] = useStyletron();
    const innerRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => innerRef.current);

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

    const handleResize = () => {
      const isMobileNow = window.innerWidth < 768;
      if (isMobile !== isMobileNow) {
        setIsMobile(isMobileNow);
      }
    };

    const handleItemClick = (selectedItem: LinkedListItemType) => {
      if (selectedItem.children?.length > 0) {
        const submenuItems = linkedList.filter((linkedItem) => linkedItem.parent === selectedItem.id);
        setOpenSubmenu(submenuItems);
        setOldOpenSubmenu(openSubmenu);
        setIsSubmenuLevelOne(!selectedItem.id.includes('.'));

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

      if (!selectedItem.id.includes('.')) {
        setItemsInPrimary((previousItems) =>
          previousItems.map((item) => ({
            ...item,
            isActive: item.id === selectedItem.id,
          }))
        );
      }

      selectedItem?.click?.();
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
        !innerRef?.current?.contains(event.target as Node) &&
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
          const index = itemsInPrimary.findIndex((item) => item.id === activeItem.id);
          const element = document.querySelector(`[data-kb-key="${index}"]`);
          if (element instanceof HTMLElement) {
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
      window.addEventListener('resize', handleResize);
      setIsMobileMenuOpen(false);
      if (isMobile) {
        toggleMenu(false);
        setIsExpanded(true);
        setOpenSubmenu([]);
      } else {
        setSelectedUtility('');
        setIsExpanded(!!openSubmenu && !isInitiallyCollapsed);
        toggleMenu(!!openSubmenu && !isInitiallyCollapsed);
        setIsMobileMenuOpen(false);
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
      <div className={css(navigationWrapper)} ref={innerRef}>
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
            className={css(
              navigationUtilitiesAndSecondaryPanelWrapper(openSubmenu.length > 0 || selectedUtility != '')
            )}
          >
            <div className={css(mainWrapperInSecondaryPanel)}>
              <div className={css({ padding: 'var(--epods--space-inset-s)' })}>
                {selectedUtility == '' && (
                  <div className={`${css(mainWrapperInSecondaryPanel)}`}>
                    <SecondaryPanel
                      submenu={openSubmenu}
                      handleItemClick={handleItemClick}
                      handleBackClick={handleBackClick}
                      showBackButton={isMobile ? true : !isSubmenuLevelOne}
                    />
                  </div>
                )}

                {selectedUtility !== '' && isMobileMenuOpen && (
                  <UtilityPanel
                    content={navigationUtilitiesContent?.find((item) => item.utilityName === selectedUtility)}
                    handleItemClick={handleItemClick}
                    handleBackClick={() => setSelectedUtility('')}
                  />
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }
);
