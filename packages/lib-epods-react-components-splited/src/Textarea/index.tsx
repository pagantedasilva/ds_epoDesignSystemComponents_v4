/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { BaseProvider } from 'baseui';
import { Theme } from '../themes/epo/index';
import { ISmartProps, IOpenInterface } from './types';
import View from './view';
import { withPermissions } from '../hoc/withPermissions';

export const EpoTextarea = (props: ISmartProps & IOpenInterface) => {
	return (
		<BaseProvider theme={Theme}>
			<View {...props} />
		</BaseProvider>
	);
};

export const Textarea = withPermissions(EpoTextarea);
