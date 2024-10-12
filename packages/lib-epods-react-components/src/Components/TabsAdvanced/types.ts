export interface TabItem {
  id: string | number;
  name: string;
  disabled?: boolean;
  editName?: (newName: string) => void;
  prependPopoverOptions?: TabPopoverOption[]; // Popover options before the tab
  appendPopoverOptions?: TabPopoverOption[]; // Popover options after the tab
}

export interface TabPopoverOption {
  label: string;
  icon?: string | boolean;
  id: string;
  actionId?: string;
  colorIcon?: string;
  disabled?: boolean;
  subList?: TabPopoverOption[]; // Sub-options for nested actions
}

export interface DropdownEvent {
  item: TabPopoverOption;
}

export interface TabsAdvancedProps {
  items: TabItem[];
  activeItemId: string | number;
  activateTab: (id: string | number) => void;
  onTabRenamed?: (id: string | number, newName: string) => void;
  dropdownOptions?: TabPopoverOption[];
  contextMenuOptions?: TabPopoverOption[];
  onDropdownAction?: (action, tabId) => void;
  allowEdit?: boolean;
  allowDnd?: boolean;
  phantom?: boolean;
  size?: 'mini' | 'compact' | 'default';
  contextMenuOnlyOnActive?: boolean;
  truncateText?: boolean;
  showOptions?: boolean;
  createTab?: (template?: TabItem) => void;
  allowCreate?: boolean;
  customCreate?: React.ReactNode;
  swapSession?: (index1: number, index2: number) => void;
  className?: string;
  controlsOnDisabledTabs?: boolean;
}

export interface TabMenuButtonProps {
  name: string;
  isActive: boolean;
  isDisabled: boolean;
  isDragging: boolean;
  id: string;
  isTabEditing: boolean;
  dropdownOptions: any[];
  setTabEditing: (e: any) => void;
  handleClick: (e: React.MouseEvent) => void;
  handleInput: any;
  handleInputBlur: any;
  handleNameChange: any;
  inputRef: any;
  labelRef: any;
  tabRef: any;
  tabIndex: string | number;
  isDragOverlay: boolean;
}

export interface SessionTabProps {
  isActive: boolean;
  isDisabled: boolean;
  isDragging: boolean;
  onClick: (e) => void;
  children: JSX.Element | JSX.Element[];
  edit: boolean;
  isDragOverlay: boolean;
}
