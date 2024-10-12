import React, { createContext } from 'react';
import ScrollableTabFrame from './TabsAdvanced/ScrollableTabFrame';
import { TabsAdvancedProps } from '../types';

export const TabsContext = createContext<TabsAdvancedProps | null>(null);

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

  return (
    <TabsContext.Provider value={{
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
    }}>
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
