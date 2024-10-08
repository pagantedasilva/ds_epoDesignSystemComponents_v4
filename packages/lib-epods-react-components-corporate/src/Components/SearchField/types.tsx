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
  clearTooltipContent?: string;
  onClearClick?: () => void;
  onSearch?: (value: string, event?: Event) => void;
  size?: 'medium' | 'large';
};
