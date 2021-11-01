import React, { forwardRef } from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { Column } from '../Column';
import { Row } from '../Row';
import { ColumnGroup } from '../Column-group';

export { Column, Row, ColumnGroup };
export type DataTreeProps = ISmartProps;
export const DataTree = React.forwardRef((props: ISmartProps, ref: any) => {
	const { forwardedRef, ...rest } = props;

	return <View rootref={ref} {...rest} />;
});
