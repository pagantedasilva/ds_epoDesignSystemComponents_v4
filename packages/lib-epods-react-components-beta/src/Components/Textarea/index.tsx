/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/index';
import { ISmartProps } from './types';
import { View } from './view';

export type TextareaProps = ISmartProps ;

export const EpoTextarea = (props: ISmartProps ) => {
	return (
		<BaseProvider theme={Theme}>
			<View {...props} />
		</BaseProvider>
	);
};

export const Textarea = EpoTextarea;
