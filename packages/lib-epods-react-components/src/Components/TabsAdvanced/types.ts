export type TtabId = string | number;

export type TSize = 'mini' | 'compact' | 'default';

export interface ITabItem {
  id: TtabId;
  name: string;
  disabled?: boolean;
  editName: (newName: string) => void;
  prependPopoverOptions?: ITabPopoverOption[];
  appendPopoverOptions?: ITabPopoverOption[];
}

export interface ITabPopoverOption {
  label: string;
  icon?: string | boolean;
  id?: string; // TODO: check
  actionId?: string;
  colorIcon?: string;
  disabled?: boolean;
  subList?: ITabPopoverOption[];
  separator?: boolean;
}

export interface IDropdownEvent {
  item: ITabPopoverOption;
}

export interface TabsAdvancedProps {
  items: ITabItem[];
  activeItemId: TtabId | undefined;
  activateTab: (id: TtabId) => void; // TODO check in Ansera
  onTabRenamed?: (id: TtabId, newName: string) => void;
  dropdownOptions?: ITabPopoverOption[];
  contextMenuOptions?: ITabPopoverOption[];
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
  swapSession: (index1: number, index2: number) => void;
  className?: React.CSSProperties;
  controlsOnDisabledTabs?: boolean;
}

export interface ITabsContextTypeExtended extends TabsAdvancedProps {
  currentEditingTab: TtabId | undefined;
  setCurrentEditingTab: React.Dispatch<React.SetStateAction<TtabId | undefined>>;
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
