/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { ISmartProps, IOpenInterface } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';

export const EpoTextarea = (props: ISmartProps & IOpenInterface) => {
	return (
		<ThemeProvider theme={Theme}>
			<View {...props} />
		</ThemeProvider>
	);
};

export const Textarea = withPermissions(EpoTextarea);
