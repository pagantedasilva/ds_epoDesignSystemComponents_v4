import { StatefulPanelProps } from 'baseui/accordion';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

declare const TRounded: {
  /** Default corner radius */
  rounded: 'rounded';
  /** @deprecated Redundant size variant. Use 'rounded' instead. */
  'rounded-sm': 'rounded-sm';
  /** @deprecated Redundant size variant. Use 'rounded' instead. */
  'rounded-lg': 'rounded-lg';
  /** No corner radius */
  'rounded-0': 'rounded-0';
  /** Rounds only the first (top) corners */
  'rounded-first': 'rounded-first';
  /** @deprecated Redundant size variant. Use 'rounded-first' instead. */
  'rounded-sm-first': 'rounded-sm-first';
  /** @deprecated Redundant size variant. Use 'rounded-first' instead. */
  'rounded-lg-first': 'rounded-lg-first';
  /** Rounds only the last (bottom) corners */
  'rounded-last': 'rounded-last';
  /** @deprecated Redundant size variant. Use 'rounded-last' instead. */
  'rounded-sm-last': 'rounded-sm-last';
  /** @deprecated Redundant size variant. Use 'rounded-last' instead. */
  'rounded-lg-last': 'rounded-lg-last';
};

declare const TTheme: {
  /** Standard panel appearance */
  default: 'default';
  /** @deprecated Use 'default' or 'phantom' instead. */
  neutral: 'neutral';
  /** @deprecated Use 'default' or 'phantom' instead. */
  positive: 'positive';
  /** @deprecated Use 'default' or 'phantom' instead. */
  negative: 'negative';
  /** @deprecated Use 'default' or 'phantom' instead. */
  info: 'info';
  /** @deprecated Use 'default' or 'phantom' instead. */
  warning: 'warning';
  /** Borderless transparent panel, similar to isPhantom in UI Kit */
  phantom: 'phantom';
};

declare const TChevronPlacement: {
  /** Chevron on the left side of the header */
  left: 'left';
  /** Chevron on the right side of the header */
  right: 'right';
};

declare const Size: {
  /** @deprecated Use 'default', 'compact' or 'mini' instead. */
  large: 'large';
  /** Standard panel density */
  default: 'default';
  /** Reduced padding and font size */
  compact: 'compact';
  /** Minimal padding and font size */
  mini: 'mini';
};

type TSize = keyof typeof Size | (string & Record<never, never>);

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Title for the header
   */
  title?: ReactNode;
  /**
   * Interactive controls (e.g. Button, Link) rendered in the header row as a
   * sibling of the expand/collapse toggle button — NOT nested inside it.
   * Use this instead of placing interactive elements inside `title`, which would
   * create nested interactive elements (invalid markup / accessibility issue).
   */
  headerActions?: ReactNode;
  /**
   * Set the status of the panel.
   */
  expanded?: boolean;
  /**
   * Sets the tabindex attribute of the header element
   */
  tabIndex?: any;
  /**
   * Object for adding properties into the header element
   */
  'header-props'?: object;
  /**
   * Wraps the panel as a LI item
   */
  accordionList?: boolean;
  /**
   * Cuts the header text and adds "..." at the end
   */
  headerEllipsis?: boolean;
  /**
   * Hides the horizontal separator of the header
   */
  hideSeparator?: boolean;
  /**
   * Hides the shadow of the panel
   */
  hideShadow?: boolean;
  /**
   * Hides the border of the panel.
   * @deprecated Use CSS overrides or the 'phantom' theme instead.
   */
  hideBorder?: boolean;
  /**
   * Hides the top border of the panel.
   * @deprecated Use CSS overrides or the 'phantom' theme instead.
   */
  hideBorderTop?: boolean;
  /**
   * Hides the bottom border of the panel.
   * @deprecated Use CSS overrides or the 'phantom' theme instead.
   */
  hideBorderBottom?: boolean;
  /**
   * Hide the right border
   */
  hideBorderRight?: boolean;
  /**
   * Hide the left border
   */
  hideBorderLeft?: boolean;
  /**
   * Hide the vertical spacing between the header and the body
   */
  hideVerticalSpacing?: boolean;
  /**
   * Hide the horizontal spacing for the selected container
   */
  hideHorizontalSpacing?: boolean;
  /**
   * Defines the corner radius of the component.
   * Recommended: 'rounded', 'rounded-0', 'rounded-first', 'rounded-last'.
   */
  rounded?: keyof typeof TRounded;
  /**
   * Defines the theme variant of the component.
   * Recommended: 'default', 'phantom'.
   */
  theme?: keyof typeof TTheme;
  /**
   * Defines the position of the chevron
   */
  chevronPlacement?: keyof typeof TChevronPlacement;
  /**
   * Defines the size density of the component.
   * Recommended: 'mini', 'compact', 'default'.
   */
  size?: TSize;
  /**
   * Set the header background color
   */
  headerBackground?: string;
  /**
   * Set the content background color
   */
  contentBackground?: string;
  /**
   * Set the card background color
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
   * Show vertical divider line before Panel content.
   * Supports TreeView layout inside panels.
   */
  hasTreeViewLine?: boolean;
}

type ISharedExternalProps = StatefulPanelProps; //AccordionProps & StatefulPanelProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps;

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
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
// exported because of STORYBOOK
export interface ISmartOwnStateToDummyProps {
  status?: boolean;
}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

// exported because of STORYBOOK
export interface IDummyOwnProps {
  rootref?: any;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
