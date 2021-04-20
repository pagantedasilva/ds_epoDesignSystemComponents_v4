import React, { forwardRef } from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { Column } from '../Column';
import { Row } from '../Row';
import { ColumnGroup } from '../Column-group';

export { Column, Row, ColumnGroup };
export type DataTreeProps = ISmartProps;
export const _DataTree = (props: ISmartProps, ref: any) => {
	const { forwardedRef, ...rest } = props;
	return <View ref={ref} {...rest} />;
};

export const DataTree = forwardRef(_DataTree);
