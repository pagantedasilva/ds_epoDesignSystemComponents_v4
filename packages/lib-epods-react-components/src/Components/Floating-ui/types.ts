import {
  UseClickProps,
  UseDismissProps,
  UseListNavigationProps,
  UseRoleProps,
  UseTypeaheadProps,
  UseFloatingOptions,
  UseHoverProps,
  safePolygon,
  FloatingFocusManagerProps,
  VirtualElement,
  FloatingTreeType,
  ReferenceType,
} from '@floating-ui/react';
import type { StyleObject } from 'styletron-react';
import { HTMLAttributes, ReactNode } from 'react';

type MenuPropsSubset = Pick<IMenuContext, 'activeIndex' | 'setActiveIndex' | 'elements'>;

export interface MenuItemProps {
  item?: any;
  label: string;
  disabled?: boolean;
  icon?: string | boolean;
  onClick: () => void;
}

export interface MultiLabel {
  /** The array of items to be rendered within the single menu item. */
  items: IMenuItem[];
  /** Style overrides for the wrapper around multi-label items (direct parent of the single item wrapper) */
  wrapperStyles?: IStylesOverrides['itemWrapperStyles'];
  /** `onKeyDown` overrides for custom keyboard navigation. Applied directly to the wrapper. */
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>, props: MenuPropsSubset) => void;
}

export interface SeparatorOptions {
  /** Whether the separator is active and should be rendered.
   * @default true
   */
  enabled: boolean;
  /** The orientation of the separator line.
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical';
}

export type TItemLabel = string | React.ReactNode | MultiLabel | (() => JSX.Element | null);

export type TOnClick = {
  event: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>;
  /** The menu item data associated with the clicked item. */
  item: IMenuItem;
};

export interface IMenuItemBase {
  /**
   * Unique identifier for the menu item.
   */
  id?: number | string;
  /**
   * The label for the menu item. Can be a string, ReactNode, or a MultiLabel object.
   */
  label: TItemLabel;
  /** An optional icon to display next to the label. Can be a string (e.g., icon name) or a ReactNode. */
  icon?: string | ReactNode;
  /** If true, the menu item is disabled and non-interactive. */
  disabled?: boolean;
  /**
   * If true, closes the menu or submenu if item is clicked and has no sub items.
   * @default true
   */
  closeOnClick?: boolean;
  /** An optional array of `IMenuItem` objects to render as a nested sub-menu. */
  subList?: IMenuItem[];
  /** Optional style overrides specific to this menu item.
   * @default {}
   */
  itemStylesOverrides?: IStylesOverrides;
  /** If true, hides the default nested icon (e.g., arrow) if a subList is present.
   * @default true
   */
  displayNestedIcon?: boolean;
}

export type IMenuItem =
  | ({
      /**
       * If present, indicates that item should be rendered as a separator.
       */
      separator: { enabled: true } & Pick<SeparatorOptions, 'orientation'>;
    } & Omit<IMenuItemBase, 'label'>)
  | IMenuItemBase;

export interface MultiLevelMenuItemProps
  extends Pick<IFloatingCommonProps, 'onRefsReady' | 'renderInPortal' | 'portalRoot'> {
  /** The menu item data to render. */
  item: IMenuItem;
  children?: React.ReactNode;
  /** An optional function to call to close the context menu, if applicable. */
  closeContextMenu?: () => void;
}

export interface SingleLevelMenuItemProps extends Pick<IFloatingCommonProps, 'renderInPortal' | 'floatingOverrides'> {
  /** The menu item data to render. */
  item: IMenuItem;
  /** Callback function invoked when the menu item is clicked. */
  onClick: ({ event, item }: TOnClick) => void;
}

interface MenuContextOverrides {
  /** Overrides for the <ul> element props. */
  ulProps?: HTMLAttributes<HTMLUListElement> & { 'data-epo': string };
}

export interface IRootMenuContext extends Pick<IDropdownMenuProps, 'overrides'> {
  /** Global overrides for Floating UI hooks. */
  floatingOverrides?: IFloatingOverrides;
  /** Global style overrides for menu elements. */
  stylesOverrides?: IStylesOverrides;
  /** If true, the menu list is rendered as a standalone list without a trigger. */
  standaloneList?: boolean;
  /** An external trigger to close the entire menu. */
  callToClose?: any;
  /** Boolean that indicates if the menu is opened. */
  isMenuOpen?: boolean;
  /** Setter for the menu's opened / closed state. */
  setIsMenuOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  /** A React ref to the element the list should be anchored to. */
  anchorEl?: React.RefObject<HTMLElement | null>;
}

export interface IMenuContext {
  /** Function to get props for individual menu items, integrating with Floating UI interaction hooks. */
  getItemProps: (userProps?: React.HTMLProps<HTMLElement>) => Record<string, unknown>;
  /** The index of the currently active (e.g., focused or hovered) menu item. */
  activeIndex: number | null;
  /** Function to set the active menu item index. */
  setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>;
  /** Function to indicate if focus is currently within the menu component. */
  setHasFocusInside: React.Dispatch<React.SetStateAction<boolean>>;
  /** Indicates whether the menu (or sub-menu) is currently open. */
  isOpen: boolean;
  /** useState dispatch function to close or open the menu. */
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  /** A list of FloatingList elements */
  elements: any[];
}

interface OverrideArgs {
  /**
   * Returns the nearest floating tree context, if available.
   */
  tree?: FloatingTreeType<ReferenceType> | null;
  /** The menu item data to render. */
  item?: IMenuItemBase;
  /** Props from the single menu item.
   * @see SingleLevelMenuItemProps
   */
  props?: Omit<
    SingleLevelMenuItemProps & React.ButtonHTMLAttributes<HTMLDivElement>,
    'item' | 'renderInPortal' | 'floatingOverrides'
  >;
}

export interface IFloatingOverrides {
  /** Overrides for the main `useFloating` hook options. */
  useFloatingOverrides?: Partial<UseFloatingOptions> | ((item?: IMenuItem) => Partial<UseFloatingOptions>);
  /** Overrides for the `useHover` hook. */
  useHoverOverrides?: Partial<UseHoverProps> | ((item?: IMenuItem) => Partial<UseHoverProps>);
  /** Overrides for the `useClick` hook. */
  useClickOverrides?: Partial<UseClickProps> | ((item?: IMenuItem) => Partial<UseClickProps>);
  /** Overrides for the `useRole` hook. */
  useRoleOverrides?: Partial<UseRoleProps> | ((item?: IMenuItem) => Partial<UseRoleProps>);
  /** Overrides for the `useDismiss` hook. */
  useDismissOverrides?: Partial<UseDismissProps> | ((item?: IMenuItem) => Partial<UseDismissProps>);
  /** Overrides for the `useListNavigation` hook. */
  useListNavigationOverrides?:
    | Partial<UseListNavigationProps>
    | ((item?: IMenuItem) => Partial<UseListNavigationProps>);
  /** Overrides for the `useTypeahead` hook. */
  useTypeaheadOverrides?: Partial<UseTypeaheadProps> | ((item?: IMenuItem) => Partial<UseTypeaheadProps>);
  /**
   * Overrides for the `FloatingFocusManager` wrapper component around the `<ul>` element.
   *
   * This component is used to manage focus states in the FloatingUI components.
   * @example focusManagerOverrides: { returnFocus: false }
   */
  focusManagerOverrides?:
    | Partial<FloatingFocusManagerProps>
    | ((item?: IMenuItem) => Partial<FloatingFocusManagerProps>);
  /** Overrides for the `safePolygon` utility, used with `useHover`.
   * @example handleClose: safePolygon(safePolygonOverrides),
   */
  safePolygonOverrides?: Parameters<typeof safePolygon>[0];
  /**
   * Overrides for the `getFloatingProps` function.
   * The props are applied directly to the `<ul>` element.
   */
  floatingPropsOverrides?: React.HTMLProps<HTMLElement> | { [key: string]: string };
  /**
   * Overrides for the single list item.
   * The props are applied to the `getItemProps` function of the useInteractions hook.
   */
  itemProps?: {
    /**
     * Whether the overrides should be merged with the existing itemProps.
     * If true, the overrides apply after the existing prop or event listener.
     */
    mergeOverrides?: boolean;
    /**
     * Overrides for the single list item.
     */
    overrides: (args: OverrideArgs) => React.HTMLProps<HTMLElement>;
  };
}

export interface StyleParams {
  /**
   *  Indicates whether the menu (or sub-menu) is currently open.
   */
  isOpen?: boolean;
  /**
   * The menu item for which the styles are being overridden (if applicable).
   */
  item?: IMenuItem;
}

export interface IStylesOverrides {
  /** Style overrides for the `<ul>` element of the menu list. */
  ulStyles?: StyleObject | ((params: StyleParams) => StyleObject);
  /** Style overrides for the wrapper around each menu item. */
  itemWrapperStyles?: StyleObject | ((params: StyleParams) => StyleObject);
  /** Style overrides for the root element of a menu item (direct parent of item content). */
  menuItemRootStyles?: StyleObject | ((params: StyleParams) => StyleObject);
  /** Style overrides for the content area within a menu item (label, icon). */
  menuItemContentStyles?: StyleObject;
  /** Style overrides specifically for the label of a menu item. */
  menuItemLabelStyles?: StyleObject;
  /** Style overrides for menu separator elements. */
  menuSeparatorStyles?: StyleObject;
  /** Style overrides for the wrapper around the list items inside of the `ul` element. */
  ulListWrapperStyles?: StyleObject | ((params: StyleParams) => StyleObject);
}

export interface IFloatingCommonProps {
  /** The array of menu items to be rendered in the floating element. */
  items: IMenuItem[];
  /** Callback function invoked when any menu item is clicked. */
  onClick: ({ event, item }: TOnClick) => void;
  /** Overrides for Floating UI hooks. */
  floatingOverrides?: IFloatingOverrides;
  /** Style overrides for menu elements. */
  stylesOverrides?: IStylesOverrides;
  /** An external trigger to close the floating element. */
  callToClose?: any;
  /**
   * Called when menu DOM refs are ready for access.
   *
   * @param refs.reference - Menu trigger element ref
   * @param refs.floating - Menu container element ref
   * @param refs.elementsRef - Array of menu item refs
   * @param refs.item - Associated menu item data
   */
  onRefsReady?: (refs: {
    reference: React.MutableRefObject<Element | VirtualElement | null>;
    floating: React.MutableRefObject<HTMLElement | null>;
    elementsRef: React.MutableRefObject<(HTMLButtonElement | null)[]>;
    item: IMenuItem;
  }) => void;
  /** If true, portals the floating element into a given container element — by default, outside of the app root and into the body.
   * @default true
   */
  renderInPortal?: boolean;
  /**
   * Specifies the root node the portal container will be appended to.
   */
  portalRoot?: HTMLElement | null | React.MutableRefObject<HTMLElement | null>;
}

interface IDropdownMenuProps {
  /** The component or content to be used as the button/trigger for the dropdown. */
  buttonComponent: TItemLabel | ((isOpen?: boolean) => string | React.ReactNode);
  /**
   * Styles overrides for the button that opens a Dropdown menu.
   */
  buttonComponentStyles?: IStylesOverrides['itemWrapperStyles'];
  /** Menu overrides. */
  overrides?: MenuContextOverrides;
  /** React Ref for the wrapper component. */
  wrapperRef?: React.Ref<HTMLButtonElement>;
}

interface IContextMenuProps {
  /** Props to be passed to `useContextMenu`. */
  menuProps: any;
  /** Function to close the context menu. */
  closeContextMenu: any;
}

export type TDropdownMenuProps = IFloatingCommonProps & IDropdownMenuProps;

export type TListProps = Omit<IFloatingCommonProps, 'renderInPortal'> &
  Pick<IRootMenuContext, 'anchorEl'> &
  Pick<IDropdownMenuProps, 'buttonComponentStyles'>;

export type TContextMenuProps = IFloatingCommonProps & IContextMenuProps;

export type TRecursiveSubMenuProps = IFloatingCommonProps;
