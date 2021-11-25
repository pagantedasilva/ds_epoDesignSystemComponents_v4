import React from 'react';
import { View } from './view';
import { ISmartProps } from './types';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type SkeletonProps = ISmartProps;

export const Skeleton = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const TestSkeleton = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Skeleton {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
