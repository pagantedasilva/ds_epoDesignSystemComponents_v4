import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type PaginatorProps = ISmartProps;
export const Paginator = React.forwardRef((props: PaginatorProps, ref: any) => {
	return <View {...props} rootref={ref} />;
});

export const TestPaginator = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Paginator {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
