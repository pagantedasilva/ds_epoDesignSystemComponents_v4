/* eslint-disable @typescript-eslint/no-use-before-define */
import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState } from './types';
import { View } from './view';
import { withPermissions } from '../../Utilities/hoc';
import { presets } from './presets';

import { useStyletron } from 'baseui';

export type DropdownProps = ISmartProps;

export const EpoDropdown = (props: ISmartProps) => {
	
	
	const [css, theme] = useStyletron();
	const getPresets = presets(css, null);
	const setPreset = props.preset ? getPresets[props.preset] : {};

	return (
		<View
			{...setPreset}
			{...props}
		/>
	);
};

export const Dropdown = withPermissions(EpoDropdown);
