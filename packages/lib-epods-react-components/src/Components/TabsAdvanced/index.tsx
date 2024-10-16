import React, { createContext, useState, useMemo } from 'react';
import ScrollableTabFrame from './viewScrollableTabFrame';
import { TabsAdvancedProps, ITabsContextTypeExtended } from './types';

const defaultContextValue: ITabsContextTypeExtended = {
  items: [],
  activeItemId: '',
  activateTab: () => { },
  onTabRenamed: () => { },
  dropdownOptions: [],
  contextMenuOptions: [],
  onDropdownAction: () => { },
  allowEdit: false,
  allowDnd: false,
  phantom: false,
  size: undefined,
  contextMenuOnlyOnActive: false,
  truncateText: false,
  showOptions: false,
  createTab: () => { },
  allowCreate: false,
  customCreate: false,
  swapSession: () => { },
  className: '',
  controlsOnDisabledTabs: false,
  currentEditingTab: '',
  setCurrentEditingTab: () => { }
};

export const TabsContext = createContext<ITabsContextTypeExtended>(defaultContextValue);

export const TabsAdvanced = React.forwardRef((props: TabsAdvancedProps, ref) => {

  const [currentEditingTab, setCurrentEditingTab] = useState<string>('');
  const contextValue: ITabsContextTypeExtended = {
    ...props,
    currentEditingTab,
    setCurrentEditingTab,
  };

  return (
    <TabsContext.Provider value={contextValue}>
      <ScrollableTabFrame />
    </TabsContext.Provider>
  );
});
