import {
  UseClickProps,
  UseDismissProps,
  UseListNavigationProps,
  UseRoleProps,
  UseTypeaheadProps,
} from '@floating-ui/react';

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

export interface IMenuContext {
  getItemProps: (userProps?: React.HTMLProps<HTMLElement>) => Record<string, unknown>;
  activeIndex: number | null;
  setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>;
  setHasFocusInside: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  overrides?: IFloatingOverrides;
}

export interface IFloatingOverrides {
  // useFloating?: any; //
  // useInteractions?: any; //
  // useHover?: UseHoverProps; //
  // useFocus?: UseFocusProps; //
  useClickOverrides?: UseClickProps;
  useRoleOverrides?: UseRoleProps;
  useDismissOverrides?: UseDismissProps;
  useListNavigationOverrides?: UseListNavigationProps;
  useTypeaheadOverrides?: UseTypeaheadProps;
  // useTransition?: UseTransitionStatusProps | UseTransitionStylesProps; //
  // useClientPoint?: UseClientPointProps; //
  safePolygonOverrides?: any;
}

// interface UseFloatingProps {
//   placement: Placement;
//   strategy: Strategy;
//   transform: boolean;
//   middleware: [];
// }
