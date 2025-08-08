import React, { createContext, useState } from 'react';
import ScrollableTabFrame from './viewScrollableTabFrame';
import { TabsAdvancedProps, ITabsContextTypeExtended, TtabId } from './types';

const defaultContextValue: ITabsContextTypeExtended = {
  items: [],
  activeItemId: undefined,
  activateTab: () => {},
  onTabRenamed: () => {},
  dropdownOptions: [],
  contextMenuOptions: [],
  onDropdownAction: () => {},
  allowEdit: false,
  allowDnd: false,
  phantom: false,
  size: 'default',
  contextMenuOnlyOnActive: false,
  truncateText: false,
  showOptions: false,
  createTab: () => {},
  allowCreate: false,
  customCreate: false,
  swapSession: () => {},
  className: undefined,
  controlsOnDisabledTabs: false,
  currentEditingTab: '',
  setCurrentEditingTab: () => {},
  isDragging: false,
  setIsDragging: () => {},
  dropdownStylesOverrides: {
    contextMenu: {},
    dotMenu: {},
  },
};

export const TabsContext = createContext<ITabsContextTypeExtended>(defaultContextValue);

export const TabsAdvanced = React.forwardRef((props: TabsAdvancedProps, ref) => {
  const [currentEditingTab, setCurrentEditingTab] = useState<TtabId | undefined>(undefined);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const contextValue: ITabsContextTypeExtended = {
    ...props,
    currentEditingTab,
    setCurrentEditingTab,
    isDragging,
    setIsDragging,
  };

  return (
    <TabsContext.Provider value={contextValue}>
      <ScrollableTabFrame />
    </TabsContext.Provider>
  );
});
