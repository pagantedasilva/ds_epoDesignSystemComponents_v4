export type NavigationItemProps = {
    isExpanded?: boolean;
    children?: React.ReactNode;
    icon?: string;
    badge?: string;
    hasChevron?: boolean;
    isActive?: boolean;
    theme?: 'primary' | 'secondary'
  } & React.ComponentPropsWithRef<'div'>;
  