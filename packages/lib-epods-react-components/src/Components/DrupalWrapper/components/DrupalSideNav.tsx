import React, { memo, SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { ACTIVE_LINK, NO_BORDER, NO_OVERFLOW, SIDEBAR_BASE_STYLES } from '../styles';
import { SideNavItem, TSideNavigation } from '../types';
import { SidebarItem } from './SidebarItem';

export const DrupalSideNav = ({ sideNavigation, root }: { sideNavigation: TSideNavigation; root: string }) => {
  const [css] = useStyletron();
  const { navigationItems, activeItemId } = sideNavigation;

  const initialItems = useMemo(() => navigationItems, [navigationItems]);

  const [items, setItems] = useState<SideNavItem[]>(initialItems);
  const [isNestedItem, setIsNestedItem] = useState<boolean>(false);

  const displayNestedMenu = useCallback((index: number) => {
    setItems((prevItems) => prevItems[index].items || []);
    setIsNestedItem(true);
  }, []);

  const displayRootMenu = useCallback(
    (e?: SyntheticEvent<HTMLButtonElement, Event>) => {
      e?.stopPropagation();
      setItems(navigationItems);
      setIsNestedItem(false);
    },
    [navigationItems]
  );

  // This function finds the path to the active item in the navigation tree
  const findActiveItemPath = useCallback(
    (items: SideNavItem[], path: number[] = []): number[] | undefined => {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        // If the current item is the active item, return the path to it
        if (item.id === activeItemId) {
          return [...path, i];
        }
        // If the current item has nested items, recursively search them
        if (item.items) {
          const nestedPath = findActiveItemPath(item.items, [...path, i]);
          // If a path is found in the nested items, return it
          if (nestedPath) {
            return nestedPath;
          }
        }
      }
      // If no active item is found, return undefined
      return undefined;
    },
    [activeItemId]
  );

  const activePath = useMemo(() => findActiveItemPath(navigationItems), [navigationItems, findActiveItemPath]);

  const handleMenuDisplay = useCallback(() => {
    if (activePath) {
      // Navigation only can have two levels for now (root and children)
      const isInnerMenu = activePath.length > 1;
      if (isInnerMenu !== isNestedItem) {
        isInnerMenu ? displayNestedMenu(activePath[0]) : displayRootMenu();
      }
    }
  }, [activePath, isNestedItem, displayNestedMenu, displayRootMenu]);

  useEffect(() => {
    handleMenuDisplay();
  }, [activePath]);

  const SidebarItems = useCallback(() => {
    return (
      <>
        {items.map((item: SideNavItem, index: number) => (
          <MemoizedSidebarItem
            key={item.id}
            item={item}
            isActive={item.id === activeItemId}
            displayRoot={isNestedItem && index === 0}
            onClickNextLevel={() => displayNestedMenu(index)}
          />
        ))}
      </>
    );
  }, [items, isNestedItem, activeItemId, displayNestedMenu]);

  const MemoizedSidebarItem = memo(
    ({
      item,
      isActive,
      displayRoot,
      onClickNextLevel,
    }: {
      item: SideNavItem;
      isActive: boolean;
      displayRoot: boolean;
      onClickNextLevel: () => void;
    }) => {
      return (
        <>
          <li className={`m-0 p-0 ${css({ ...NO_OVERFLOW })}`}>
            {displayRoot && (
              <div className={css(SIDEBAR_BASE_STYLES)}>
                <Button
                  iconBefore="keyboard_arrow_left"
                  shape="pill"
                  theme="secondary"
                  aria-label="Back to root menu"
                  overrides={{
                    BaseButton: {
                      style: () => ({
                        ...NO_BORDER,
                        backgroundColor: '#D9DDE3',
                      }),
                    },
                  }}
                  onClick={displayRootMenu}
                />
                <p className="m-0 pl-s">{root}</p>
              </div>
            )}
          </li>
          <li key={item.id} className={`m-0 p-0 ${css({ ...NO_OVERFLOW })} ${isActive ? css({ ...ACTIVE_LINK }) : ''}`}>
            <SidebarItem item={item} onClickNextLevel={onClickNextLevel} />
          </li>
        </>
      );
    }
  );

  return (
    <div
      className={
        'scrollable-y ' +
        css({
          width: '244px',
          backgroundColor: '#EEEFF2',
        })
      }
    >
      <FocusManager
        direction={ArrowDirection.UpDown}
        whitelistSelector='button[data-epo="list-option-button"]'
        enableLooping
      >
        <ul className={css({ padding: 0, margin: 0, listStyle: 'none' })}>
          <SidebarItems />
        </ul>
      </FocusManager>
    </div>
  );
};
