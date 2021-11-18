import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type HeaderProps = ISmartProps;

export const Header = (props: HeaderProps) => {
	return <View {...props} />;
};

export const TestHeader = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Header {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
