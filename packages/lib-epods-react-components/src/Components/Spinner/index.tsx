import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type SpinnerProps = ISmartProps;

export const Spinner = React.forwardRef((props: SpinnerProps, ref: any) => {
	return <View ref={ref} {...props} />;
});

export const TestSpinner = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Spinner {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
