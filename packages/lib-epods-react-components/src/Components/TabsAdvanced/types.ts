import type { IMenuItem, IStylesOverrides } from '../Floating-ui/types';

export type TtabId = string | number;

export type TSize = 'mini' | 'compact' | 'default';

export interface ITabItem {
  id: TtabId;
  name: React.ReactNode;
  disabled?: boolean;
  editName?: (newName: string) => void;
  prependPopoverOptions?: TTabPopoverOption[];
  appendPopoverOptions?: TTabPopoverOption[];
}

interface ITabPopoverOption {
  id?: string;
  actionId?: string;
  colorIcon?: string;
}

export type TTabPopoverOption = ITabPopoverOption & IMenuItem;

export interface IDropdownEvent {
  item: TTabPopoverOption;
}

interface IDropdownStyles {
  contextMenu?: IStylesOverrides;
  dotMenu?: IStylesOverrides;
}

export interface TabsAdvancedProps {
  items: ITabItem[];
  activeItemId: TtabId | undefined;
  activateTab: (id: TtabId, index?: number) => void; // index is neccessary for this handler in Ansera, but optional in the rest of cases
  onTabRenamed?: (id: TtabId, newName: string) => void;
  dropdownOptions?: TTabPopoverOption[];
  contextMenuOptions?: TTabPopoverOption[];
  onDropdownAction?: (action, tabId) => void;
  allowEdit?: boolean;
  allowDnd?: boolean;
  phantom?: boolean;
  size?: TSize;
  contextMenuOnlyOnActive?: boolean;
  truncateText?: boolean;
  showOptions?: boolean;
  createTab?: (template?: ITabItem) => void;
  allowCreate?: boolean;
  customCreate?: React.ReactNode;
  swapSession?: (index1: number, index2: number) => void;
  className?: React.CSSProperties;
  controlsOnDisabledTabs?: boolean;
  /**
   * Overrides the styles for the dropdown menus.
   *
   * Provide an object with two keys:
   * - `contextMenu`: for overriding the context menu styles.
   * - `dotMenu`: for overriding the dot menu (three dots menu) styles.
   */
  dropdownStylesOverrides?: IDropdownStyles;
}

export interface ITabsContextTypeExtended extends TabsAdvancedProps {
  currentEditingTab: TtabId | undefined;
  setCurrentEditingTab: React.Dispatch<React.SetStateAction<TtabId | undefined>>;
  isDragging: boolean;
  setIsDragging: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface DndListProps {
  makeTabVisible: () => void;
  updateNavState: () => void;
}

export interface DndItemProps {
  item: ITabItem;
  index: number;
  makeTabVisible: () => void;
  isDragOverlay: boolean;
}

export interface TabItemProps {
  item: ITabItem;
  index: number;
  isDragging: boolean;
  isDragOverlay: boolean;
  makeTabVisible: () => void;
}
