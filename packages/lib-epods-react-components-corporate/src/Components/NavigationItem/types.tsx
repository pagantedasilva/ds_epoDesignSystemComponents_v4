export type NavigationItemProps = {
  itemPosition?: number;
  isExpanded?: boolean;
  children?: React.ReactNode;
  icon?: string;
  badge?: string;
  hasChevron?: boolean;
  isActive?: boolean;
  theme?: 'primary' | 'secondary';
  handleClick?: (item?: NavigationItemType | NavigationItemType[]) => void;
  item?: NavigationItemType | NavigationItemType[];
  level?: number;
  isCard?: boolean;
} & React.ComponentPropsWithRef<'button'>;

export type NavigationItemType = {
  icon?: string;
  label: string;
  click?: () => void;
  parent?: string;
  children?: string[] | '';
  submenu?: NavigationItemType[];
  badge?: string;
};
