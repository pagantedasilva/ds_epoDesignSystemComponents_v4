import React, { forwardRef } from 'react';
import { ISmartProps, IUtilityButtonType as IUtilityButtonTypeAlias } from './types';
import { View } from './view';
import HeaderDividerInternal from './Components/HeaderDivider';
import { ProjectData as ProjectDataAlias } from '../AppSwitcher/types';
export { AiStarsGradient as AiStarsIcon } from './Components/AiStarsGradient';

export type HeaderNeutralProps = Omit<ISmartProps, 'css' | '$style'>;

export type { ProjectDataAlias as ProjectData };
export type { IUtilityButtonTypeAlias as IUtilityButtonType };

export const HeaderNeutral = forwardRef<HTMLElement, ISmartProps>((props, ref) => {
  return <View {...props} ref={ref} />;
});

export const HeaderDivider = HeaderDividerInternal;
