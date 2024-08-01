import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type HeaderProps = Omit<ISmartProps, 'css'>;

export const Header = (props: HeaderProps) => {
  return <View {...props} />;
};

export const HeaderNeutral = (props: HeaderProps) => {
  return <View {...props} />;
};

export { EPOLogo, EPOLogoBase64 } from './EPOLogo';
