/* eslint-disable @typescript-eslint/no-use-before-define */
import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState } from './types';
import { View } from './view';
import { presets } from './presets';
import { useStyletron } from '../../Themes';

export type DropdownProps = ISmartProps;

<<<<<<< HEAD
export const EpoDropdown = (props: ISmartProps) => {
	const getPresets = presets(null);
=======
export const Dropdown = (props: ISmartProps) => {
	const [css, theme] = useStyletron();
	const getPresets = presets(css, null);
>>>>>>> develop
	const setPreset = props.preset ? getPresets[props.preset] : {};

	return <View {...setPreset} {...props} />;
};
