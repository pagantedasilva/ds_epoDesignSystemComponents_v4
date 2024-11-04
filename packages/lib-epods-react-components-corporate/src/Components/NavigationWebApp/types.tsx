import { NavigationItemType } from "../NavigationItem/types";

export type NavigationPanelProps = {
    theme?: 'primary' | 'secondary';
    overlay?: boolean;
    isExpanded?: boolean;
    navigation?: NavigationItemType[];
  } & React.ComponentPropsWithRef<'div'>;