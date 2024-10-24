export interface MenuProps {
  label: string;
  nested?: boolean;
  children?: React.ReactNode;
  icon?: any;
  closeContextMenu?: () => void;
}

// TODO: Simplify label and icon as they are inside item object

export interface MenuItemProps {
  item?: any;
  label: string;
  disabled?: boolean;
  icon: string;
}
