import { InputProps as BaseInputProps } from '@epo/epods-react-components/src/Components/Input';

export type InputProps = Omit<
  BaseInputProps,
  | 'asTitle'
  | 'phantom'
  | 'iconBefore'
  | 'iconAfter'
  | 'warning'
  | 'size'
  | 'clearTooltipPlacement'
  | 'onClearClick'
  | 'onlyIcon'
>;
