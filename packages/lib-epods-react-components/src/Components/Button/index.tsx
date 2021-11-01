import React from 'react';
import { withTooltip } from './../../Utilities/hoc/withTooltip';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type ButtonProps = ISmartProps;

export const LocalButton = React.forwardRef((props: ButtonProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const Button = withTooltip(LocalButton);
// export const TButton = withTooltip(Button);

export const TestButton = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<View {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
