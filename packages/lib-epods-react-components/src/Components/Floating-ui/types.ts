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

export interface IMenuContext {
  getItemProps: (userProps?: React.HTMLProps<HTMLElement>) => Record<string, unknown>;
  activeIndex: number | null;
  setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>;
  setHasFocusInside: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  standaloneList?: boolean;
  overrides?: IFloatingOverrides;
}

export interface IFloatingOverrides {
  useFloatingOverrides?: UseFloatingOptions; //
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

// interface UseFloatingProps {
//   placement: Placement;
//   strategy: Strategy;
//   transform: boolean;
//   middleware: [];
// }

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
