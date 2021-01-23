/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

const EpoList = (props: ISmartProps) => {
	return <View {...props} />;
};

export const NestedList = EpoList;
