import { View } from './view';
import { ISmartProps } from './types';

export type CheckboxProps = Omit<ISmartProps, 'css'>;

export const Checkbox = View;
