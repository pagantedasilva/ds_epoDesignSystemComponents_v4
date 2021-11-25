import React from 'react';
import { ISmartProps } from './types';
import { View, CardFooter as _CardFooter } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type CardProps = ISmartProps;

export const Card = React.forwardRef((props: CardProps, ref: any) => {
	return <View ref={ref} {...props} />;
});

export const CardFooter = _CardFooter;

export const TestCard = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Card {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
