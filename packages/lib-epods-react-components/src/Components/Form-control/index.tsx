import { mergeOverrides } from 'baseui';
import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type FormGroupProps = ISmartProps;

export const FormControl = (props: ISmartProps) => {
	return <View {...props} />;
};

export const FormControlFieldset = (props: ISmartProps) => {
	const { overrides = {}, ...rest } = props;
	return (
		<fieldset>
			<View
				{...rest}
				overrides={mergeOverrides(
					// @ts-ignore
					overrides,
					{
						Label: {
							props: {
								$as: 'legend',
							},
						},
						ControlContainer: {
							style: {
								display: 'inline-block',
							},
						},
					},
				)}
			/>
		</fieldset>
	);
};
