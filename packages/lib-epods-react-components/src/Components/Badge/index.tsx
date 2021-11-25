import { readFile } from 'fs';
import React from 'react';
import { IBadgeProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type BadgeProps = IBadgeProps;
export const Badge = React.forwardRef((props: BadgeProps, ref: any) => {
	return (
		<View rootref={ref} {...props}>
			{props.children}
		</View>
	);
});

export const TestBadge = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Badge {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
