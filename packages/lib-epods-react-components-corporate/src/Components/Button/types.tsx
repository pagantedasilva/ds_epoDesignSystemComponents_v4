import { ButtonProps as BaseButtonProps } from '@epo/epods-react-components/lib/Components/Button';

type ThemeOptions = 'primary' | 'secondary' | 'tertiary' | 'minimal' | 'inverted' | 'minimal-inverted';

type ButtonSizeOptions = 'small' | 'medium' | 'large';

type IconButtonSizeOptions = ButtonSizeOptions | 'tiny';

type ShapeOptions = 'circular' | 'rounded';

export const BUTTON_SIZE: Record<ButtonSizeOptions, Exclude<BaseButtonProps['size'], 'mini'>> = {
  small: 'compact',
  medium: 'default',
  large: 'large',
};

export const ICON_BUTTON_SIZE: Record<IconButtonSizeOptions, BaseButtonProps['size']> = {
  ...BUTTON_SIZE,
  tiny: 'mini',
};

export const SHAPE: Record<ShapeOptions, Exclude<BaseButtonProps['shape'], 'default' | 'square' | 'first' | 'last'>> = {
  circular: 'pill',
  rounded: 'round',
};

type BaseButtonPropsInherit = Pick<
  BaseButtonProps,
  'iconAfter' | 'iconBefore' | 'children' | 'onClick' | 'mode' | 'isSelected' | 'focusInset'
> &
  Omit<React.ComponentPropsWithRef<'button'>, 'onFocus' | 'onBlur' | 'key' | 'translate' | 'onClick'>;

export type RegularButtonProps = BaseButtonPropsInherit & {
  theme?: ThemeOptions;
  size?: keyof typeof BUTTON_SIZE;
  shape?: keyof typeof SHAPE;
};
export type IconButtonProps = BaseButtonPropsInherit & {
  theme?: ThemeOptions;
  size?: keyof typeof ICON_BUTTON_SIZE;
  shape?: keyof typeof SHAPE;
};

export type ButtonProps = ({ onlyIcon?: false } & RegularButtonProps) | ({ onlyIcon: true } & IconButtonProps);
