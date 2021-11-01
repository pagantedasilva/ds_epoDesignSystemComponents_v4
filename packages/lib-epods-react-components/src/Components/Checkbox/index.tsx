import React, { useState } from 'react';
import { View } from './view';
import { SfView } from './statefulView';
import { ISmartProps } from './types';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type CheckboxProps = ISmartProps;

export const Checkbox = View;

export const TestCheckbox = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Checkbox {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};

/* export const EpoStatefullCheckbox = (props: any) => {
	const { onChange, initValue, ...rest } = props;
	const [checked, setChecked] = useState<boolean>(props.initialState.checked);
	return (
		<SfView
			{...rest}
			checked={checked}
			initialState={props.initialState}
			onChange={(e: any) => {
				setChecked(!checked);
				onChange && onChange;
			}}
		/>
	);
};

export const StatefulCheckbox = EpoStatefullCheckbox;
 */
