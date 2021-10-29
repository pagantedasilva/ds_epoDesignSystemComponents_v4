import React from 'react';
import { IDummyProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export const DropdownButton = (props: IDummyProps) => {
	return <View {...props} />;
};

export const TestDropdownButton = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<DropdownButton {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
