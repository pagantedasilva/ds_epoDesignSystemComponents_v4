import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { KIND as _KIND } from './types';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type KIND = _KIND;

export type SliderProps = ISmartProps;
export const Slider = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const TestSlider = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Slider {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
