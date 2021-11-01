import React from 'react';
import { Radio } from '../Radio';
import { IItemType, ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type RadioGroupProps = ISmartProps;

export const RadioGroup = React.forwardRef((props: ISmartProps, ref: any) => {
	const { items, ...rest } = props;
	return (
		<View {...rest} ref={ref}>
			{items &&
				items.map((item: IItemType, _index: number) => (
					<Radio key={_index} {...item}>
						{item.label}
					</Radio>
				))}
			{props.children}
		</View>
	);
});

export const TestRadioGroup = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<RadioGroup {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
