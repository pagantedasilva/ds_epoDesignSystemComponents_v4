import { ISmartProps } from './types';
import { PriorityContainerView } from './view';
import ToggleDropdownButtonView from './Components/ToggleDropdownButton';

export type PriorityContainerProps = Omit<ISmartProps, 'css'>;
export const PriorityContainer = PriorityContainerView;

export const ToggleDropdownButton = ToggleDropdownButtonView;
