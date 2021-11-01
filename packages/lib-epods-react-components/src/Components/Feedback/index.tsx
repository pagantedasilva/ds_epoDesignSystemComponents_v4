import React from 'react';
import { ISmartProps, KIND as IKind } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type FeedbackProps = ISmartProps;
export type KIND = IKind;

export const Feedback = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const TestFeedback = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Feedback {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
