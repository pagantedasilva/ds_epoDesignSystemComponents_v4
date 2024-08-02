import { ISmartProps as BaseTextareaProps } from '@epo/epods-react-components/src/Components/Textarea/types';

export type TextareaProps = Omit<
  BaseTextareaProps,
  'clearable' | 'disableClearTooltip' | 'phantom' | 'positive' | 'readOnly' | 'size' | 'warning'
>;
