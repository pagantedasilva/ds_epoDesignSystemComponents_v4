import React from 'react';
import { ISmartProps } from './typesLegacy';
import { View } from './viewLegacy';
import { ISmartProps as ISmartPropsNeutral } from './types';
import { View as ViewNeutral } from './view';

export type HeaderProps = Omit<ISmartProps, 'css'>;

export const Header = (props: HeaderProps) => {
  return <View {...props} />;
};

export type HeaderNeutralProps = ISmartPropsNeutral;

export const HeaderNeutral = (props: HeaderNeutralProps) => {
  return <ViewNeutral {...props} />;
};

export { EPOLogo, EPOLogoBase64 } from './EPOLogo';
