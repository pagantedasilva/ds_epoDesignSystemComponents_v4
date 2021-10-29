import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type ButtonGropuProps = ISmartProps;
export const ButtonGroup = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} />;
});

export const TestButtonGroup = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<ButtonGroup {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
