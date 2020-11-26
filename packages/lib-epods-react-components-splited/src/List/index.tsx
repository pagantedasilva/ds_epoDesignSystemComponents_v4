/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { ISmartProps } from './types';
import View from './view';

export const EpoList = (props: ISmartProps) => {
	return <View {...props} />;
};

export const List = EpoList;
