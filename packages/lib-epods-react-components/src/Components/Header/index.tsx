import React from 'react';
import { ISmartCustomProps } from './types';
import { View } from './view';

export type HeaderProps = ISmartCustomProps;

export const Header = (props: HeaderProps) => {
	return <View {...props}/>;
};
