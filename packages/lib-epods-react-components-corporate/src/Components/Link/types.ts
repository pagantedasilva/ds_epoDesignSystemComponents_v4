import { LinkProps as BaseLinkProps } from '@epo/epods-react-components/lib/Components/Link';

export const iconSizeMap = {
  small: 'tiny',
  default: 'small',
};

export const sizeMap = {
  small: 'mini',
  default: 'default',
} as const;

export type LinkSize = keyof typeof sizeMap;

export const linkIcon = {
  BEFORE: 'before',
  LIST: 'list',
} as const;

type LinkIconType = (typeof linkIcon)[keyof typeof linkIcon];

export type LinkProps = Omit<BaseLinkProps, 'size' | 'iconAfter' | 'iconBefore'> & {
  /**
   * Sizes of the link
   * @default 'default'
   */
  size?: LinkSize;
  /**
   * Determines whether the icon is rendered at the start of the link
   * 'before' | 'list' | undefined
   * @requires false
   */
  hasIcon?: LinkIconType;
  /**
   * Icon ligature/svg/react node for the link if hasIcon is defined
   * @requires false
   */
  icon?: React.ReactNode;
};
