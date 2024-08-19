import { ButtonProps as BaseButtonProps } from '@epo/epods-react-components/lib/Components/Button';

type ThemeOptions = 'primary' | 'secondary' | 'tertiary' | 'minimal' | 'inverted' | 'minimal-inverted';

type SizeOptions = 'large' | 'default' | 'compact';

export type ButtonProps = Omit<BaseButtonProps, 'text' | 'startEnhancer' | 'endEnhancer'> & {
  onlyIcon?: boolean;
  theme?: ThemeOptions;
  size?: SizeOptions;
};
