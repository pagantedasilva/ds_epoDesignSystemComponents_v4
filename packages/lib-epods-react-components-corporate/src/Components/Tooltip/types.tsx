import { TooltipProps as BaseTooltipProps } from '@epo/epods-react-components/lib/Components/Tooltip';

export type TooltipProps = Omit<BaseTooltipProps, 'size' | 'focusLock' | 'returnFocus' | 'autoFocus'>;
