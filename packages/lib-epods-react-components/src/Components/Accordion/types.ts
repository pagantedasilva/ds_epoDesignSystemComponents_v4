import { AccordionProps, StatefulPanelProps } from 'baseui/accordion';
import { StandardEngine } from 'styletron-react';
import { ReactText } from 'react';

export interface ISmartState {}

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
  theme?: 'default' | 'neutral' | 'positive' | 'negative' | 'info' | 'warning' | 'phantom';
  /**
   * Defines the position of the chevron
   */
  chevronPlacement?: 'left' | 'right';
  /**
   * Sets the size density for the panel
   */
  size?: 'large' | 'default' | 'compact' | 'mini' | string | undefined;
  /**
   * Rounding of the corners
   */
  rounded?: 'rounded' | 'rounded-sm' | 'rounded-lg' | 'rounded-0';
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
  onExpand?: (expandedTabs: ReactText[]) => any;
  /**
   * Injects a className attribute in the root tag
   */
  wrapperClassName?: string;
}

type ISharedExternalProps = AccordionProps & StatefulPanelProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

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
export interface IHandlers {
  // e.g. onChangeHandler: SelectProps['onChange'];
}
