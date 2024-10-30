export type NavigationItemProps = {
  itemPosition?: number;
  isExpanded?: boolean;
  children?: React.ReactNode;
  icon?: string;
  badge?: string;
  hasChevron?: boolean;
  isActive?: boolean;
  theme?: 'primary' | 'secondary';
  handleSelectedItemValue?: any; // TO DO: GIVE TYPE
} & React.ComponentPropsWithRef<'div'>;
