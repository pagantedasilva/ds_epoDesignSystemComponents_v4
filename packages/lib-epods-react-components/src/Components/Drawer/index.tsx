import React, { ReactNode } from 'react';
import { ISmartProps } from './types';
import { DrawerSubtitleView, DrawerTitleView, View } from './view';

export type DrawerProps = Omit<ISmartProps, 'css'>;

export const Drawer = React.forwardRef((props: DrawerProps, ref: any) => {
  return <View {...props} ref={ref} />;
});

export const DrawerTitle = (props: ISmartProps) => {
  // props.children can be React.ReactNode or (() => React.ReactNode)
  const children = typeof props.children === 'function' ? props.children() : props.children;
  return <DrawerTitleView {...props} children={children} />;
};

export const DrawerSubtitle = (props: ISmartProps) => {
  // props.children can be React.ReactNode or (() => React.ReactNode)
  const children = typeof props.children === 'function' ? props.children() : props.children;
  return <DrawerSubtitleView {...props} children={children} />;
};
