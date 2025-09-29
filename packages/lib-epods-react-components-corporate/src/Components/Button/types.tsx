import { ButtonProps as BaseButtonProps } from '@epo/epods-react-components/lib/Components/Button';
import { ReactNode } from 'react';

type ThemeOptions = 'primary' | 'secondary' | 'tertiary' | 'minimal' | 'inverted' | 'minimal-inverted';

type ButtonSizeOptions = 'small' | 'medium' | 'large';

type IconButtonSizeOptions = ButtonSizeOptions | 'tiny';

type ShapeOptions = 'circular' | 'rounded' | 'first' | 'last';

export const BUTTON_SIZE: Record<ButtonSizeOptions, Exclude<BaseButtonProps['size'], 'mini'>> = {
  small: 'compact',
  medium: 'default',
  large: 'large',
};

export const ICON_BUTTON_SIZE: Record<IconButtonSizeOptions, BaseButtonProps['size']> = {
  ...BUTTON_SIZE,
  tiny: 'mini',
};

export const SHAPE: Record<ShapeOptions, Exclude<BaseButtonProps['shape'], 'default' | 'square'>> = {
  circular: 'pill',
  rounded: 'round',
  first: 'first',
  last: 'last',
};

type BaseButtonPropsInherit = Omit<
  BaseButtonProps,
  'size' | 'startEnhancer' | 'endEnhancer' | 'shape' | 'theme' | 'iconBefore' | 'iconAfter'
> &
  Omit<React.ComponentPropsWithRef<'button'>, 'onFocus' | 'onBlur' | 'key' | 'translate' | 'onClick'>;

export type RegularButtonProps = BaseButtonPropsInherit & {
  theme?: ThemeOptions;
  iconBefore?: ReactNode | string;
  iconAfter?: ReactNode | string;
  size?: keyof typeof BUTTON_SIZE;
  shape?: keyof typeof SHAPE;
};
export type IconButtonProps = BaseButtonPropsInherit & {
  theme?: ThemeOptions;
  iconBefore?: ReactNode | string;
  iconAfter?: ReactNode | string;
  size?: keyof typeof ICON_BUTTON_SIZE;
  shape?: keyof typeof SHAPE;
};

export type ButtonProps = ({ onlyIcon?: false } & RegularButtonProps) | ({ onlyIcon: true } & IconButtonProps);
