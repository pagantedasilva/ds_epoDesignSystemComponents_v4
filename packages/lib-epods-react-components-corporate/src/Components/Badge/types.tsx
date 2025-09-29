import { BadgeProps } from '@epo/epods-react-components/lib/Components/Badge';

export const TBadgeColors = {
  blue: 'blue',
  green: 'green',
  yellow: 'yellow',
  red: 'red',
  white: 'white',
  grey: 'grey',
} as const;

export type BadgeThemeType = keyof typeof TBadgeColors;

export type CorporateBadgeProps = Omit<BadgeProps, 'theme'> & {
  /**
   * Determines the signal color of the badge
   * 'blue' | 'green' | 'grey' | 'yellow' | 'red' | 'white' | undefined
   * @requires false
   */
  theme?: BadgeThemeType;
} & React.ComponentPropsWithRef<'span'>;
