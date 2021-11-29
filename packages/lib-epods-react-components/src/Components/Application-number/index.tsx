import * as React from 'react';

import {View} from './view';
import { IDummyProps } from './types';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export const ApplicationNumber = (props: IDummyProps) => {
	return <View {...props} />;
};

export const TestApplicationNumber = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<ApplicationNumber {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
