/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';

import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type TabsProps = ISmartProps & withPermissionsProps;

export const Tabs = React.forwardRef((props: TabsProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const TestTabs = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Tabs {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
