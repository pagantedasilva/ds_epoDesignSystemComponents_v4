import { ITabPopoverOption } from '../TabsAdvanced/types';

export interface RecursiveSubMenuProps {
  items: ITabPopoverOption[];
  onClick: () => void;
}

export interface MenuProps {
  label: string | React.ReactNode;
  nested?: boolean;
  children?: React.ReactNode;
  icon?: any;
  closeContextMenu?: () => void;
}

export interface MenuItemProps {
  item?: any;
  label: string;
  disabled?: boolean;
  icon?: string | boolean;
  onClick: () => void;
}

// export interface MenuItemType {
//   label: string;
//   icon?: React.ReactNode;
//   separator?: boolean;
//   subList?: MenuItemType[];
// }

// export interface FloatingDropdownMenuProps {
//   items: MenuItemType[];
//   buttonComponent: React.ReactNode;
//   onClick: (item: MenuItemType) => void;
// }

// export interface MenuPropsOld {
//   visible: boolean;
//   ref: React.RefObject<HTMLDivElement>;
//   anchorPoint: { x: number; y: number };
// }

// export interface FloatingContextMenuProps {
//   items: MenuItemType[];
//   onClick: (item: MenuItemType) => void;
//   menuProps: MenuPropsOld;
//   closeContextMenu: () => void;
// }
