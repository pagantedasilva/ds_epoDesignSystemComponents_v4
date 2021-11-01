import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type InputProps = ISmartProps;
export const Input = React.forwardRef((props: ISmartProps, ref: any) => {
	const { readOnly, disabled, ...rest } = props;
	return (
		<View {...rest} ref={ref} readOnly={readOnly} disabled={readOnly && props.type == 'color' ? true : disabled} />
	);
});

export const TestInput = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Input {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
