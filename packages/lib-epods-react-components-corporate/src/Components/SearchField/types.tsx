import { InputProps } from '../Input/types';

export type SearchFieldProps = Omit<
  InputProps,
  | 'disableFocusRing'
  | 'error'
  | 'iconAfter'
  | 'iconBefore'
  | 'max'
  | 'min'
  | 'positive'
  | 'readOnly'
  | 'required'
  | 'size'
  | 'type'
  | 'warning'
> & {
  buttonIcon?: string;
  buttonLabel?: string;
  onSearch?: (value: string, event?: React.SyntheticEvent<HTMLButtonElement, Event>) => void;
  size?: 'medium' | 'large';
};
