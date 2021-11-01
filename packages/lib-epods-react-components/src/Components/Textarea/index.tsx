/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
// import { BaseProvider } from 'baseui';
// import { Theme } from '../../Themes/index';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type TextareaProps = ISmartProps;

export const Textarea = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View ref={ref} {...props} />;
});

export const TestTextarea = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Textarea {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
