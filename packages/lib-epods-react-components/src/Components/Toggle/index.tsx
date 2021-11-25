import React from 'react';
import { View } from './view';
import { ISmartProps } from './types';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type ToggleProps = ISmartProps;

export const Toggle = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View aria-label="toggle" {...props} ref={ref} />;
});

export const TestToggle = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Toggle {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
