import React, { createContext, useState, useMemo } from 'react';
import ScrollableTabFrame from './TabsAdvanced/ScrollableTabFrame';
import { TabsAdvancedProps } from '../types';

interface TabsContextType extends TabsAdvancedProps {
  currentEditingTab: any,
  setCurrentEditingTab: any,
}

export const TabsContext = createContext<TabsContextType | null>(null);

export const TabsAdvanced = React.forwardRef((props: TabsAdvancedProps) => {
  const {
    items,
    activeItemId,
    activateTab,
    onTabRenamed,
    dropdownOptions,
    contextMenuOptions,
    onDropdownAction,
    allowEdit,
    allowDnd,
    phantom = false,
    size,
    contextMenuOnlyOnActive,
    truncateText,
    showOptions,
    createTab,
    allowCreate,
    customCreate,
    swapSession,
    className,
    controlsOnDisabledTabs = false,
  } = props;

  const [currentEditingTab, setCurrentEditingTab] = useState<string>('default state');

  const contextValue = {
    items,
    activeItemId,
    activateTab,
    onTabRenamed,
    dropdownOptions,
    contextMenuOptions,
    onDropdownAction,
    allowEdit,
    allowDnd,
    phantom,
    size,
    contextMenuOnlyOnActive,
    truncateText,
    showOptions,
    createTab,
    allowCreate,
    customCreate,
    swapSession,
    className,
    controlsOnDisabledTabs,
    currentEditingTab,
    setCurrentEditingTab,
  }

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
