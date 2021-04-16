import { TreeTableProps } from 'primereact/treetable';
import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState } from './types';
import { View } from './view';

export type DataTreeProps = ISmartProps;
export const DataTree = (props: ISmartProps) => {
	const { ...rest } = props;
	return <View ref={props.forwardedRef} {...rest} />;
};
