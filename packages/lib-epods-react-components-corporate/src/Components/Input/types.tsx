import { InputProps as BaseInputProps } from '@epo/epods-react-components/lib/Components/Input';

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
  | 'readOnly'
  | 'clearable'
> & {
  __internal?: {
    overrides?: BaseInputProps['overrides'];
    clearable?: boolean;
  };
};
