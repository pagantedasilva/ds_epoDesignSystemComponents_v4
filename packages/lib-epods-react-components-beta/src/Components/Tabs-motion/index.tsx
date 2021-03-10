/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';

import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoTabs = (props: EpoType) => {
	return (
		<ThemeProvider theme={Theme}>
			<View {...props}></View>
		</ThemeProvider>
	);
};

export const Tabs = EpoTabs;
