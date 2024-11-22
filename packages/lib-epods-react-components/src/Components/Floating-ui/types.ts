import {
  UseClickProps,
  UseDismissProps,
  UseListNavigationProps,
  UseRoleProps,
  UseTypeaheadProps,
  UseFloatingOptions,
  UseHoverProps,
} from '@floating-ui/react';

export interface MultiLevelMenuItemProps {
  label: any;
  nested?: boolean;
  children?: React.ReactNode;
  icon?: any;
  closeContextMenu?: () => void;
}

// TODO: Simplify label and icon as they are inside item object
export interface SingleLevelMenuItemProps {
  item?: any;
  label: string;
  disabled?: boolean;
  icon: string;
}

export interface IRootMenuContext {
  overrides?: IFloatingOverrides;
  standaloneList?: boolean;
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
  ulStylesOverrides?: React.CSSProperties;
  singleItemStylesOverrides?: React.CSSProperties;
}

export interface IFloatingDropdownMenuOverrides {
  items: any[];
  buttonComponent: any;
  onClick: (item: any) => void;
  overrides?: IFloatingOverrides;
}

export interface IFloatingListOverrides {
  items: any[];
  onClick: (item: any) => void;
  overrides?: IFloatingOverrides;
}
