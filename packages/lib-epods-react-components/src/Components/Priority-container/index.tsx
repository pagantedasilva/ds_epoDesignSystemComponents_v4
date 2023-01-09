import { ISmartProps } from './types';
import { PriorityContainerView } from './view';

export type PriorityContainerProps = Omit<ISmartProps, 'css'>;
export const PriorityContainer = PriorityContainerView;
