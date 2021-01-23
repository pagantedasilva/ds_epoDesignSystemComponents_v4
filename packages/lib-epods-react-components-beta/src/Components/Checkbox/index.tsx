import React, { useState } from 'react';
import { View } from './view';
import { SfView } from './statefulView';
import { withPermissions } from '../../Utilities/hoc/withPermissions';

export const Checkbox = withPermissions(View);

export const EpoStatefullCheckbox = (props: any) => {
	const { onChange, initValue, ...rest } = props;
	const [checked, setChecked] = useState<boolean>(props.initialState.checked);
	return (
		<SfView
			{...rest}
			checked={checked}
			initialState={props.initialState}
			onChange={(e: any) => {
				setChecked(!checked);
				onChange && onChange(e);
			}}
		/>
	);
};

export const StatefulCheckbox = withPermissions(EpoStatefullCheckbox);
