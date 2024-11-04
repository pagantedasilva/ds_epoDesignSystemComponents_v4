import React, { useEffect } from 'react';
import { StyleObject, useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import { NavigationItemType } from '../NavigationItem/types';
import { PrimaryPanel } from './primaryPanel';
import { SecondaryPanel } from './secondaryPanel';
import { NavigationPanelProps } from './types';
import { navigationPanelRootStyles } from './styles';
import { convertToLinkedList } from './utils';

export const NavigationWebApp = (props: NavigationPanelProps) => {
  const { className, theme, overlay, isExpanded, navigation = [], ...rest } = props;
  const [css] = useStyletron();
  const [openSubmenu, setOpenSubmenu] = React.useState(navigation);
  const [submenuHistory, setSubmenuHistory] = React.useState<NavigationItemType[][]>([navigation]);

  console.clear();
  console.log('navigation');
  console.log(navigation);
  console.log({ submenuHistory });
  
  const linkedList = convertToLinkedList(navigation);
  console.log('linkedList');
  console.log(linkedList);

  const handleItemClick = (item) => {
    if ('submenu' in item) {
      setSubmenuHistory(prevHistory => [...prevHistory, openSubmenu]); 
      setOpenSubmenu(item.submenu);
    } else {
      setOpenSubmenu(navigation);
      setSubmenuHistory([navigation]);
    }
  };

  const handleBackClick = () => {
    setSubmenuHistory(prevHistory => {
      const newHistory = [...prevHistory]; 
      newHistory.pop(); 
      const lastSubmenu = newHistory[newHistory.length - 1] || navigation; 
      setOpenSubmenu(lastSubmenu);
      return newHistory; 
    });
  };

  return (
    <div className="flex-grow-1 d-flex">
      <aside className="d-flex position-relative">
        <div className={css(navigationPanelRootStyles('primary', overlay, isExpanded))} {...rest}>
          <PrimaryPanel
            isExpanded={isExpanded}
            navigationTree={navigation}
            handleItemClick={handleItemClick}
          ></PrimaryPanel>
        </div>
      </aside>
      {submenuHistory.length > 1 && (
        <main className="flex-grow-1">
          <div className={css(navigationPanelRootStyles('secondary', overlay, true))} {...rest}>
            <SecondaryPanel
              submenu={openSubmenu}
              handleItemClick={handleItemClick}
              handleBackClick={handleBackClick}
            ></SecondaryPanel>
          </div>
        </main>
      )}
    </div>
  );
};
