/* eslint-disable @typescript-eslint/no-use-before-define */
import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState } from './types';
import { View } from './view';
import { presets } from './presets';

export type DropdownProps = ISmartProps;

export const Dropdown = (props: ISmartProps) => {
	const getPresets = presets(null);
	const setPreset = props.preset ? getPresets[props.preset] : {};

	return <View {...setPreset} {...props} />;
};
