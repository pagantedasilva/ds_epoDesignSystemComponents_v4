import React, { createContext, useState, useMemo } from 'react';
import ScrollableTabFrame from './TabsAdvanced/ScrollableTabFrame';
import { TabsAdvancedProps, ITabsContextTypeExtended } from '../types';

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

export const TabsAdvanced = React.forwardRef((props: TabsAdvancedProps) => {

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


// To refactor

// export const TabsNew = React.forwardRef((props: any, ref: any) => {
//   return (
//     <TabsContext.Provider value={props}>
//       <ScrollableTabFrame>
//         <DndTabs>
//           items.map((item) => {
//             return(
//               <TabItem />
//             )
//           })
//         </DndTabs>
//       </ScrollableTabFrame>
//       // <NewTabButton />
//     </TabsContext.Provider>
//   )
// });
