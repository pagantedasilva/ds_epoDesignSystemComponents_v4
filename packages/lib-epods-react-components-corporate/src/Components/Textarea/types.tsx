import { ISmartProps as BaseTextareaProps } from '@epo/epods-react-components/lib/Components/Textarea/types';

export type TextareaProps = Omit<
  BaseTextareaProps,
  'clearable' | 'disableClearTooltip' | 'phantom' | 'positive' | 'readOnly' | 'size' | 'warning'
>;
