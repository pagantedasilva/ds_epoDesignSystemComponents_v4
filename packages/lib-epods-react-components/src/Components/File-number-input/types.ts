import { ReactNode, FocusEvent } from 'react';

import { ButtonProps } from 'baseui/button';
import { ButtonOverrides } from 'baseui/button';
import { StyleObject } from '../../Themes';
import { PLACEMENT } from 'baseui/popover';

export const SIZE = {
  default: 'default',
  mini: 'mini',
  compact: 'compact',
};

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   *  List of file numbers
   */
  dossiers: string[];
  /**
   * String for input placeholder
   */
  inputPlaceholder?: string;
  /**
   * Alternative mount node
   */
  popoverMountNode?: any;
  /**
   * Callback called when list is open
   */
  onListOpen?: () => void;
  /**
   *  List placement (placement of baseui/popover )
   */
  listPlacement?: keyof typeof PLACEMENT;
  /**
   * Callback called when user clicks outside
   */
  onClickOutside?: () => void;
  /**
   * Button overrides from baseui
   */
  buttonOverrides?: ButtonOverrides;
  /**
   * Button classname
   */
  buttonClassName?: StyleObject;
  /**
   * Callback called when list is closed
   */
  onListClose?: () => void;
  /**
   * Callback called when input blur is triggered
   */
  onBlur?: (event: FocusEvent<HTMLDivElement>, inputValue?: string) => void;
  /**
   * Callback called when item list click event is triggered or enter/space key pressed
   */
  onItemSelect?: (item) => void;
  /**
   * Callback called when input click event is triggered or enter/space key pressed
   */
  onInputSelect?: (inputValue) => void;
  /**
   * Callback called when button click event is triggered
   */
  onButtonClick?: (inputValue) => void;
  /**
   * Props send to baseui popover
   */
  popoverProps?: any;
  /**
   * Props send to baseui button
   */
  buttonProps?: any;
  /**
   * Allows to un stack on scroll
   */
  ignoreBoundary?: boolean;
  /**
   * @deprecated (Will be removed in upcoming versions, use ariaLabel prop instead)
   * Aria label for file number input
   */
  arialLabel?: string;
  /**
   * Aria label for file number input
   */
  ariaLabel?: string;
  /**
   * Tooltip for action button
   */
  actionButtonTooltip?: string;
  /**
   * Header definition. Not shown if it is not set.
   */
  headerList?: ReactNode;
  /**
   * Enables the context menu
   */
  enableContextMenu?: boolean;
  /**
   * Menu items type
   */
  contextMenuItems?: TContextMenuItems[];
  /**
   * Error message
   */
  errorMessage?: string;
  /**
   * Component sizes
   */
  size?: 'mini' | 'compact' | 'default';
  /**
   * The max height of the list
   */
  maxHeightList?: string;
  /**
   * The input width (e.g. used when mini, compact, default are not enough)
   */
  inputWidth?: string;
  /**
   * Focus on the input when component is loaded
   */
  autofocus?: boolean;
  /**
   * Default Value of the input
   */
  defaultValue?: string;
  /**
   * Align the error message on the right (by default is left)
   * Works only error message is displayed
   */
  isErrorRightAligned?: boolean;
  /**
   * Display error message as an overlay (default is true)
   *
   */
  isErrorDisplayedAsOverlay?: boolean;
  /**
   * Defines the controlled Input value.
   * Used only when `preserveInputOnBlur` prop is true.
   */
  value?: string;
  /**
   * Defines the controlled Input onChange handler.
   * Used only when `preserveInputOnBlur` prop is true.
   */
  onChange?: (value: string) => void;
  /**
   * Wether the input is preserved on blur
   * @default false
   */
  preserveInputOnBlur?: boolean;
  /**
   *  Add iconBefore inside the input
   *  @default undefined
   */
  iconBefore?: string;
}

export type TContextMenuItems = {
  label: string;
  iconBefore?: string;
  iconAfter?: string;
  disabled?: boolean;
  href?: string;
  onItemSelect?: () => void;
  closeOnSelect?: () => void;
};

export type ContextMenuListProps = {
  isOpen: boolean;
  items: TContextMenuItems[];

  highlightedIndex: number;
  enabledHighlightedIndex: number;
  internalHighlightedIndexArray: number[];

  setHighlightedIndex: (index: number) => void;
  setEnabledHighlightedIndex: (index: number) => void;

  closeContextMenuAndResetIndex: () => void;
  onSelect: (event: React.MouseEvent<HTMLUListElement>) => void;

  className?: string;
  children: React.ReactNode;
};

export interface KeyboardActionContext {
  state: {
    isListOpen: boolean;
    inputValue: string;
    filteredDossiers: string[];
    highlightedIndex: number;
    initialDossiers: string[];
    isError: boolean;
  };
  refs: {
    listRef: React.RefObject<HTMLUListElement>;
  };
  actions: {
    updateInputValue: (val: string) => void;
    commitPreviousValue: (val: string) => void;
    setFilteredDossiers: (dossiers: string[]) => void;
    setIsContextMenuButtonDisabled: (disabled: boolean) => void;
    setIsListOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
    onInputEnterKeyDownEvent: () => void;
    setIsError: (error: boolean) => void;
    openListAndHighlightTheItem: () => void;
    setHighlightedIndex: (index: number) => void;
    isKeyPressed: (event: React.KeyboardEvent<HTMLDivElement>, lookFor: string) => boolean | undefined;
  };
}

export type DropdownMenuListProps = {
  children: React.ReactNode;
  className?: string;
  onItemClick: (value: string) => void;
};

export type DropdownTriggerProps = React.HTMLAttributes<HTMLDivElement> & {
  containerRef?: React.Ref<HTMLDivElement>;
  handleBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  handleKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
};

type ISharedExternalProps = Omit<ButtonProps, 'shape'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
  Omit<React.ComponentPropsWithRef<'button'>, 'onFocus' | 'onBlur' | 'key' | 'translate' | 'onChange'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}

export interface PopoverMenuRef {
  closeMoreActionsPopover: () => void;
}
