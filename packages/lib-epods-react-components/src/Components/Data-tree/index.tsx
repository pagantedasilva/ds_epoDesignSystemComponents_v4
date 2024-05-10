import React from 'react';
import { Column } from '../Column';
import { ColumnGroup } from '../Column-group';
import { getPaginatorTemplate } from '../Paginator/templates';
import { Row } from '../Row';
import { ISmartProps } from './types';
import { View } from './view';

export { Column, ColumnGroup, Row };

export type DataTreeProps = ISmartProps;

export const DataTree = React.forwardRef((props: DataTreeProps, ref: any) => {
	const { paginatorTemplate, ...rest } = props;

	// DO NOT REMOVE TO REVIEW W/PAGINATOR
	// const customTemplate = getPaginatorTemplate(props);

	return <View ref={ref} {...props} />;
});
