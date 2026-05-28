import { ReactNode } from 'react';

export type TMegaMenuItem = {
  /** Unique value of the list item */
  id: number | string;
  /** ClassName of the list item */
  className?: string;
  /** Label of the list item */
  label?: string;
  /** ReactNode of the list instead. Rendered instead of label when defined */
  reactNode?: ReactNode;
  /** Array of nested items */
  subItems?: TMegaMenuItem[];
  /** Link of the item */
  link?: string;
};

export type TMegaMenuItemProps = TMegaMenuItem & {
  onClick?: () => void;
  onKeyDown?: (e: any) => void;
  tabIndex?: number;
  hasSubItems?: boolean;
  isActive?: boolean;
};

export type MegaMenuBackButtonProps = Pick<TMegaMenuItem, 'id' | 'className' | 'label'> & {
  onClick?: () => void;
  tabIndex?: number;
};

export type TMegaMenuProps = {
  /**
   * Classname of heading container
   */
  headingContainerClassname?: string;
  /**
   * Heading section rendered as a React.Node
   */
  heading?: React.ReactNode;
  /**
   * Classname of component container
   */
  containerClassname?: string;
  /**
   * Classname of inFocus container
   */
  inFocusClassname?: ReactNode;
  /**
   * inFocus section rendered as a React.Node
   */
  inFocusContainer?: React.ReactNode;
  /**
   * Classname of level 1 container
   */
  level1ContainerClassname?: string;
  /**
   * Classname of level 2 container
   */
  level2ContainerClassname?: string;
  /**
   * Classname of level 3 container
   */
  level3ContainerClassname?: string;
  /**
   * Array of items (item with id, classname, label, ReactNode, subItems, link)
   */
  items: TMegaMenuItem[];
  /**
   * CallBack on close icon button aim to close
   */
  onClose?: () => void;
};
