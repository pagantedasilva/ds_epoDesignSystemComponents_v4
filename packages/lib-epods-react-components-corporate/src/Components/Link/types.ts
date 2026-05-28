import { LinkProps as BaseLinkProps } from '@epo/epods-react-components/lib/Components/Link/index';

export const LINK_ICON_SIZE = {
  small: 'tiny',
  default: 'small',
} as const;

export const LINK_SIZE = {
  SMALL: 'small',
  DEFAULT: 'default',
} as const;

export const LINK_BASE_SIZE = {
  [LINK_SIZE.SMALL]: 'mini',
  [LINK_SIZE.DEFAULT]: 'default',
} as const;

export const LINK_ICON = {
  before: 'before',
  list: 'list',
} as const;

export const LINK_COLOR = {
  DEFAULT: 'default',
  INVERTED: 'inverted',
} as const;

export type TLinkColor = (typeof LINK_COLOR)[keyof typeof LINK_COLOR];
export type TLinkSize = (typeof LINK_SIZE)[keyof typeof LINK_SIZE];

export type LinkProps = Omit<BaseLinkProps, 'size' | 'iconAfter' | 'iconBefore' | 'color'> & {
  /**
   * Sizes of the link
   * @default 'default'
   */
  size?: TLinkSize;
  /**
   * Icon ligature/svg/react node for the link if hasIcon is defined
   * @requires false
   */
  icon?: React.ReactNode | string;
  /**
   * Determines whether the icon is rendered at the start of the link
   * @requires false
   */
  hasIcon?: (typeof LINK_ICON)[keyof typeof LINK_ICON];
  /**
   * Determines the color of the link
   * @default 'default'
   */
  color?: TLinkColor;
};
