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
  items: TabItem[]; // Array of tabs
  activeItemId: string | number; // Active tab's ID
  activateTab: (id: string | number) => void; // Function to activate a tab
  onTabRenamed?: (id: string | number, newName: string) => void; // Function called when tab is renamed
  dropdownOptions?: TabPopoverOption[]; // Dropdown menu options for each tab
  contextMenuOptions?: TabPopoverOption[]; // Context menu options for each tab
  onDropdownAction?: (action, tabId) => void; // Action handler for dropdown/context menu
  allowEdit?: boolean; // Flag to allow editing tab names
  allowDnd?: boolean; // Flag to allow drag-and-drop tab reordering
  phantom?: boolean; // Option to display phantom-style tabs
  size?: 'mini' | 'compact' | 'default'; // Size of the tabs
  contextMenuOnlyOnActive?: boolean; // Show context menu only on the active tab
  truncateText?: boolean; // Truncate text to fit the tab
  showOptions?: boolean; // Show dropdown button for tab options
  createTab?: (template?: TabItem) => void; // Function to create a new tab, optionally from a template
  allowCreate?: boolean; // Flag to allow creating new tabs
  customCreate?: React.ReactNode; // Custom create tab button
  swapSession?: (index1: number, index2: number) => void; // Function to swap two tabs in the session
  className?: string; // Custom class name for styling
  controlsOnDisabledTabs?: boolean; // Enable context menu controls on disabled tabs
}

export interface NewTabProps {
  createTab: () => void;
  allowCreate: boolean;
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
