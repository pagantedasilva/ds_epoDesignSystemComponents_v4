import React from 'react';
import { ISmartProps, ProjectData as ProjectDataAlias, IUtilityButtonType as IUtilityButtonTypeAlias} from './types';
import { View } from './view';
import { HeaderDivider as _HeaderDivider } from './Components/HeaderDivider';

export type HeaderNeutralProps = Omit<ISmartProps, 'css' | '$style'>;;

export type { ProjectDataAlias as ProjectData };
export type { IUtilityButtonTypeAlias as IUtilityButtonType };

export const HeaderNeutral = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const HeaderDivider = _HeaderDivider;
