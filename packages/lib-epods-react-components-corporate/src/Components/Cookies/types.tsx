import { CheckboxProps } from '../Checkbox/types';

export type CookiesProps = React.ComponentPropsWithRef<'div'>;

export type CookiesLinkProps = CookiesProps & { url?: string; introText?: string };
export type CookiesButtonProps = CookiesProps & { clickAction?: () => void };
export type CookiesCheckboxProps = CheckboxProps;
