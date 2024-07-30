import { ISmartProps as BaseTextareaProps } from '@epo/epods-react-components/src/Components/Textarea/types';
import { ReactNode } from 'react';

export type TextareaProps = Omit<
	BaseTextareaProps,
	'isCaptionOverlay' | 'overlayCaptionMaxWidth' | 'overlayCaptionMinWidth' | 'warning' | 'size'
>;
