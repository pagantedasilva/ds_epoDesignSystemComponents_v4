import {
  UseClickProps,
  UseDismissProps,
  UseListNavigationProps,
  UseRoleProps,
  UseTypeaheadProps,
  UseFloatingOptions,
  UseHoverProps,
} from '@floating-ui/react';
import type { StyleObject } from 'styletron-react';
import { TTabPopoverOption } from '../TabsAdvanced/types';

export interface RecursiveSubMenuProps {
  items: TTabPopoverOption[];
  onClick: () => void;
}

export type TItemLabel = string | React.ReactNode;
export type TOnClick = {
  event: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>;
  item: IMenuItem;
};

export interface MenuItemProps {
  item?: any;
  label: string;
  disabled?: boolean;
  icon?: string | boolean;
  onClick: () => void;
}

export interface IMenuItem {
  label: TItemLabel;
  icon?: string;
  disabled?: boolean;
  separator?: boolean;
  subList?: IMenuItem[];
  // itemFloatingOverrides?: IFloatingOverrides;
  itemStylesOverrides?: IStylesOverrides;
}

export interface MultiLevelMenuItemProps {
  item: IMenuItem;
  children?: React.ReactNode;
  closeContextMenu?: () => void;
}

// TODO: Simplify label and icon as they are inside item object
export interface SingleLevelMenuItemProps {
  item: IMenuItem;
  onClick: ({ event, item }: TOnClick) => void;
}

export interface IRootMenuContext {
  floatingOverrides?: IFloatingOverrides;
  stylesOverrides?: IStylesOverrides;
  standaloneList?: boolean;
  callToClose?: any;
}
export interface IMenuContext {
  getItemProps: (userProps?: React.HTMLProps<HTMLElement>) => Record<string, unknown>;
  activeIndex: number | null;
  setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>;
  setHasFocusInside: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
}

/**
 * Interface to manage floating UI hooks overrides
 * Commented hooks are not currently used or required for customization
 */
export interface IFloatingOverrides {
  useFloatingOverrides?: UseFloatingOptions;
  // useInteractionsOverrides?: any; //
  useHoverOverrides?: UseHoverProps;
  // useFocusOverrides?: UseFocusProps; //
  useClickOverrides?: UseClickProps;
  useRoleOverrides?: UseRoleProps;
  useDismissOverrides?: UseDismissProps;
  useListNavigationOverrides?: UseListNavigationProps;
  useTypeaheadOverrides?: UseTypeaheadProps;
  // useTransitionOverrides?: UseTransitionStatusProps | UseTransitionStylesProps; //
  // useClientPointOverrides?: UseClientPointProps; //
  safePolygonOverrides?: any;
}

export interface IStylesOverrides {
  ulStyles?: StyleObject;
  itemWrapperStyles?: StyleObject;
  menuItemRootStyles?: StyleObject;
  menuItemContentStyles?: StyleObject;
  menuItemLabelStyles?: StyleObject;
  menuSeparatorStyles?: StyleObject;
  // TODO: contextMenuRootStyles?: StyleObject;
}

interface IFloatingCommonProps {
  items: IMenuItem[];
  onClick: ({ event, item }: TOnClick) => void;
  floatingOverrides?: IFloatingOverrides;
  stylesOverrides?: IStylesOverrides;
  callToClose?: any;
}
interface IDropdownMenuProps {
  buttonComponent: TItemLabel;
}

interface IContextMenuProps {
  menuProps: any;
  closeContextMenu: any;
}

export type TDropdownMenuProps = IFloatingCommonProps & IDropdownMenuProps;
export type TListProps = IFloatingCommonProps;
export type TContextMenuProps = IFloatingCommonProps & IContextMenuProps;
export type TRecursiveSubMenuProps = IFloatingCommonProps;
