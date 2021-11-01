import React from 'react';
import { ISmartProps } from './types';
import { DrawerSubtitleView, DrawerTitleView, View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type DrawerProps = ISmartProps;

export const Drawer = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const DrawerTitle = (props: ISmartProps) => {
	return <DrawerTitleView {...props} />;
};

export const DrawerSubtitle = (props: ISmartProps) => {
	return <DrawerSubtitleView {...props} />;
};

export const TestDrawer = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Drawer {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
