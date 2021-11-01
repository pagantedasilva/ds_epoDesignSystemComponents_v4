import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type DatepickerProps = ISmartProps;

export const Datepicker = React.forwardRef((props: DatepickerProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const TestDatepicker = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Datepicker {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
