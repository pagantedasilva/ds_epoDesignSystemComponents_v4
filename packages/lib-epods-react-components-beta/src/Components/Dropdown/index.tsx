/* eslint-disable @typescript-eslint/no-use-before-define */
import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState, IOpenInterface } from './types';
import { View } from './view';
import { withPermissions } from '../../Utilities/hoc';
import { presets } from './presets';

export const EpoDropdown = (props: ISmartProps & IOpenInterface) => {


	const setPreset = props.preset ? presets[props.preset] : {};

	return (
		<View
			{...setPreset}
			{...props}
		/>
	);
};

export const Dropdown = withPermissions(EpoDropdown);
