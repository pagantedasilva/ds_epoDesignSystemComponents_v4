import React from 'react';
import { ISmartProps, CLOSE_SOURCE as _CLOSE_SOURCE, KIND as _KIND, ROLE as _ROLE } from './types';
import { View } from './view';

export type KIND = _KIND;
export type ROLE = _ROLE;
export type CLOSE_SOURCE = _CLOSE_SOURCE;
export type DialogProps = Omit<ISmartProps, 'css'>;

export const Dialog = React.forwardRef((props: DialogProps, ref: any) => {
  return <View {...props} ref={ref} />;
});

export { DialogBody, DialogFooter } from './view';
