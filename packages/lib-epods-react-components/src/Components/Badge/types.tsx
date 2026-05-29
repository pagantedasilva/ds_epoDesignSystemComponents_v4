import { ReactNode } from 'react';
import { colourPalette } from '../../Utilities/types/SharedProps';
import { TETHER_PLACEMENT } from '../Tooltip/types';

export declare const TBadgeColors: {
  green: 'green';
  grey: 'grey';
  red: 'red';
  blue: 'blue';
  default: 'default';
  lightindigo: 'lightindigo';
  lightpurple: 'lightpurple';
  lightblue: 'lightblue';
  lightneutral: 'lightneutral';
  lightamber: 'lightamber';
  outline: 'outline';
};

declare const Size: {
  mini: 'mini';
  compact: 'compact';
  default: 'default';
  large: 'large';
};

export type TSize = keyof typeof Size | (string & Record<never, never>);

declare const TBoderStyle: {
  solid: 'solid';
  dashed: 'dashed';
  dotted: 'dotted';
};

declare const TBorderRadius: {
  square: 'square';
  'rounded-sm': 'rounded-sm';
  rounded: 'rounded';
  'rounded-lg': 'rounded-lg';
  pill: 'pill';
};

declare const TFontSize: {
  compact: 'compact';
  default: 'default';
};

declare const TFontWeight: {
  regular: 'regular';
  semibold: 'semibold';
  bold: 'bold';
};

export interface IBadgeProps extends React.ComponentPropsWithRef<'span'> {
  /**
   * Defines the variant of the component
   */
  theme?: keyof typeof TBadgeColors;
  /**
   * Defines the variant of the component
   */
  disabled?: boolean;
  /**
   * Content of the badge
   */
  children?: ReactNode;
  /**
   * Sizes of the badge
   */
  size?: TSize;
  /**
   * Defines if the badge is a "notification" badge
   * or a classic badge (with label)
   */
  isNotification?: boolean;
  /**
   * Direction where the tooltip of a "notification" badge
   * will be shown
   */
  tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  borderStyle?: keyof typeof TBoderStyle;
  borderColor?: colourPalette | (string & Record<never, never>);
  borderWidth?: string;
  borderRadius?: keyof typeof TBorderRadius;
  backgroundColor?: colourPalette | (string & Record<never, never>);
  textColor?: colourPalette | (string & Record<never, never>);
  fontSize?: keyof typeof TFontSize;
  fontWeight?: keyof typeof TFontWeight;
  disabledBackgroundColor?: colourPalette | (string & Record<never, never>);
  disabledBorderColor?: colourPalette | (string & Record<never, never>);
  disabledTextColor?: colourPalette | (string & Record<never, never>);
}
