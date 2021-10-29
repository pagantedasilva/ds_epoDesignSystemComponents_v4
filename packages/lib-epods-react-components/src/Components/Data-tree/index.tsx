import React, { forwardRef } from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { Column } from '../Column';
import { Row } from '../Row';
import { ColumnGroup } from '../Column-group';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export { Column, Row, ColumnGroup };
export type DataTreeProps = ISmartProps;
export const DataTree = React.forwardRef((props: ISmartProps, ref: any) => {
	const { forwardedRef, ...rest } = props;
	return <View rootref={ref} {...rest} />;
});

export const TestDataTree = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<DataTree {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
