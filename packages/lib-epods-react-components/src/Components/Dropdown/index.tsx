/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { presets } from './presets';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type DropdownProps = ISmartProps;

export const Dropdown = React.forwardRef((props: ISmartProps, ref: any) => {
	const getPresets = presets(null);
	const setPreset = props.preset ? getPresets[props.preset] : {};

	return <View {...setPreset} {...props} ref={ref} />;
});

export const TestDropdown = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Dropdown {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
