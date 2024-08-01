import React from 'react';
import { ISmartProps, KIND as IKind } from './types';
import { NotificationFooter, View } from './view';

export type NotificationProps = Omit<ISmartProps, 'css'>;
export type KIND = keyof typeof IKind;

export const Notification = React.forwardRef((props: NotificationProps, ref: any) => {
  return <View {...props} ref={ref} />;
});

export { NotificationFooter };
