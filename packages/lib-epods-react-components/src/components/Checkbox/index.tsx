import React, { useState } from 'react';
import View from './view';
import SfView from './statefulView';
import { withPermissions } from '../../Utilities/hoc/withPermissions';

export const Checkbox = View;

export const StatefulCheckbox = (props: any) => {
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
