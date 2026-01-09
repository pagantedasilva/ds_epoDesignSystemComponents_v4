import { InputProps as BaseInputProps } from '@epo/epods-react-components/lib/Components/Input';
import { ButtonProps } from '../Button/types';
import { InputOverrides as BaseInputOverrides } from 'baseui/input';

export interface InputOverrides extends BaseInputOverrides {
  [key: string]: any;
  MaskToggleButton?: {
    component?: (args: ButtonProps) => React.ReactNode;
  };
  MaskToggleShowIcon?: {
    component?: () => React.ReactNode;
  };
  MaskToggleHideIcon?: {
    component?: () => React.ReactNode;
  };
}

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
