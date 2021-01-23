import React, { useEffect } from 'react';
import { ISmartProps } from './types';
import { View } from './view';

type EpoType = ISmartProps;

export const Toolbar = (props: EpoType) => {
	return <View {...props} />;
};
