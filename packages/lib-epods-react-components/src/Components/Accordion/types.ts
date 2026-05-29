import { AccordionProps, StateReducer, StatefulPanelProps } from 'baseui/accordion';
import { Key } from 'react';
import { StandardEngine } from 'styletron-standard';

export interface ISmartState {}

declare const TTheme: {
  default: 'default';
  neutral: 'neutral';
  positive: 'positive';
  negative: 'negative';
  info: 'info';
  warning: 'warning';
  phantom: 'phantom';
};

declare const TChevronPlacement: {
  left: 'left';
  right: 'right';
};

declare const Size: {
  large: 'large';
  default: 'default';
  compact: 'compact';
  mini: 'mini';
};

type TSize = keyof typeof Size | (string & Record<never, never>);

declare const TRounded: {
  rounded: 'rounded';
  'rounded-sm': 'rounded-sm';
  'rounded-lg': 'rounded-lg';
  'rounded-0': 'rounded-0';
};

// // Dummy and Smart shared props
export interface ISharedOwnProps {
  id?: string;
  /**
   * Truncates the header text with ellipsis
   */
  headerEllipsis?: boolean;
  /**
   * Hide the separator between the header and the body
   */
  hideSeparator?: boolean;
  /**
   * Hide the shadow between the header and the body
   */
  hideShadow?: boolean;
  /**
   * Hide the all the borders
   */
  hideBorder?: boolean;
  /**
   * Hide the top border
   */
  hideBorderTop?: boolean;
  /**
   * Hide the bottom border
   */
  hideBorderBottom?: boolean;
  /**
   * Hide the vertical spacing between the header and the body
   */
  hideVerticalSpacing?: boolean;
  /**
   * Hide the horizontal spacing for the selected container
   */
  hideHorizontalSpacing?: boolean;
  /**
   * Themes attribute
   */
  theme?: keyof typeof TTheme;
  /**
   * Defines the position of the chevron
   */
  chevronPlacement?: keyof typeof TChevronPlacement;
  /**
   * Sets the size density for the panel
   */
  size?: TSize;
  /**
   * Rounding of the corners
   */
  rounded?: keyof typeof TRounded;
  /**
   * Set the header background color
   */
  headerBackground?: string;
  /**
   * Set the header background color
   */
  contentBackground?: string;
  /**
   * Set the header background color
   */
  cardBackground?: string;
  /**
   * Set a panel as the second level panel
   */
  secondLevel?: boolean;
  /**
   * Set a content background to transparent
   */
  transparentContent?: boolean;
  /**
   * Returns an array of the nodes that are expanded
   */
  onExpand?: (expandedTabs: Key[]) => any;
  /**
   * Handler called each time the component state changes.
   * Used to override default state-change functionality.
   *
   */
  stateReducer?: StateReducer;
  /**
   * Injects a className attribute in the root tag
   */
  wrapperClassName?: string;
}

type ISharedExternalProps = Omit<AccordionProps, 'stateReducer'> & StatefulPanelProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
}

export interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
  // Props needed only by the dummy component
  engine?: StandardEngine;
  theme?: string;
  fit?: 'full-height' | 'full-width';
  space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl';
}

// // Types for event handlings
export interface IHandlers {}
