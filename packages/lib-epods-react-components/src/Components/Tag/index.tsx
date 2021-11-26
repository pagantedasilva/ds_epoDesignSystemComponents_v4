import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type TagProps = ISmartProps;

export const Tag = React.forwardRef((props: TagProps, ref: any) => {
	const { theme = 'blue-grey' } = props;

	return <View {...props} theme={theme} ref={ref} />;
});

export const TestTag = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Tag {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
